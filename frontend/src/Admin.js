import { useState, useEffect } from "react";
import { Box, Alert, Container, Paper, Tabs, Tab, Typography, Badge } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AdvertisementsTab from "./components/admin/AdvertisementsTab";
import UsersTab from "./components/admin/UsersTab";
import ApplicationsTab from "./components/admin/ApplicationsTab";
import CompaniesTab from "./components/admin/CompaniesTab";
import EditDialog from "./components/admin/EditDialog";
import DeleteDialog from "./components/admin/DeleteDialog";
import CreateDialog from "./components/admin/CreateDialog";

export default function AdminPage() {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState(0);
  const [editDialog, setEditDialog] = useState({ open: false, data: null, name: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null, name: null });
  const [createDialog, setCreateDialog] = useState({ open: false, data: {}, name: null });
  const [advertisements, setAdvertisements] = useState([]);
  const [users, setUsers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);

  const templates = {
    advertisement: { title: null, description: null, full_description: null, type_contract: null, location: null, duration: null, experience: null, salary: null, type_hybrid: null, languages: null, studies: null, type_work: null, company_id: null, start_date: null, skills: [], picture: null },
    application: { user_id: null, company_id: null, advertisement_id: null, name: null, email: null, tel: null, cover_letter: null, state: null, cv: null },
    company: { name: null, logo: null, description: null, location: null, email: null, tel: null, website: null },
    user: { email: null, password: null, name: null, tel: null }
  };

  const handleEdit = (row, name) => setEditDialog({ open: true, data: row, name });
  const handleDelete = (id, name) => setDeleteDialog({ open: true, id, name });
  const handleCreate = (data, name) => setCreateDialog({ open: true, data, name });

  const confirmDelete = async () => {
    try {
      const response = await fetch(`http://localhost:3001/${deleteDialog.name}/${deleteDialog.id}`, { method: "DELETE", credentials: "include" });
      if (response.status === 401) navigate("/login");
      else if (response.status !== 200) setErrorMessage("Something went wrong");
      else refreshDatas();
    } catch (e) {
      console.log(e);
    } finally {
      setDeleteDialog({ open: false, id: null, name: null });
    }
  };

  const saveEdit = async () => {
    try {
      const response = await fetch(`http://localhost:3001/${editDialog.name}/${editDialog.data.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editDialog.data),
        credentials: "include",
      });
      if (response.status === 401) navigate("/login");
      else if (response.status !== 200) setErrorMessage("Something went wrong");
      else refreshDatas();
    } catch (e) {
      console.error(e);
    } finally {
      setEditDialog({ open: false, data: null, name: null });
    }
  };

  const saveCreate = async () => {
    try {
      const response = await fetch(`http://localhost:3001/${createDialog.name}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createDialog.data),
        credentials: "include",
      });
      if (response.status === 401) navigate("/login");
      else if (response.status !== 200) setErrorMessage("Something went wrong");
      else refreshDatas();
    } catch (e) {
      console.error(e);
    } finally {
      setCreateDialog({ open: false, data: {}, name: null });
    }
  };

  async function fetchData(type, set) {
    try {
      setErrorMessage(null);
      const response = await fetch(`http://localhost:3001/${type}`, { credentials: "include" });
      if (response.status === 401) navigate("/login");
      else if (response.status !== 200) setErrorMessage("Something went wrong");
      else set(await response.json());
    } catch (e) {
      console.error(e);
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric" });
  };

  useEffect(() => {
    fetchData("companies", setCompanies);
    fetchData("advertisements", setAdvertisements);
    fetchData("users", setUsers);
    fetchData("applications", setApplications);
  }, []);

  const refreshDatas = () => {
    fetchData("companies", setCompanies);
    fetchData("advertisements", setAdvertisements);
    fetchData("users", setUsers);
    fetchData("applications", setApplications);
  };

  const handleDownloadCV = (id) => window.location.assign(`http://localhost:3001/applications/${id}/cv`);
  const handleDownloadCl = (id) => window.location.assign(`http://localhost:3001/applications/${id}/cl`);

  const handleMarkAsRead = async (id) => {
    try {
      const response = await fetch(`http://localhost:3001/applications/${id}/read`, {
        method: "PATCH",
        credentials: "include",
      });
      if (response.status === 401) navigate("/login");
      else if (response.status !== 200) setErrorMessage("Something went wrong");
      else refreshDatas();
    } catch (e) {
      console.error(e);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const response = await fetch("http://localhost:3001/applications/read-all/all", {
        method: "PATCH",
        credentials: "include",
      });
      if (response.status === 401) navigate("/login");
      else if (response.status !== 200) setErrorMessage("Something went wrong");
      else refreshDatas();
    } catch (e) {
      console.error(e);
    }
  };

  const unreadCount = applications.filter(app => !app.read).length;

  return (
    <>
      <Header />
      <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh", py: 4 }}>
        <Container maxWidth="xl">
          <Typography variant="h3" sx={{ mb: 4, fontWeight: 700 }}>Administration</Typography>
          {errorMessage && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2, fontWeight: "medium", fontFamily: '"Outfit", sans-serif !important', "& *": { fontFamily: '"Outfit", sans-serif !important' } }}>
              {errorMessage}
            </Alert>
          )}
          <Paper sx={{ mb: 3 }}>
            <Tabs value={currentTab} onChange={(e, v) => setCurrentTab(v)}>
              <Tab label="Advertisements" />
              <Tab label="Users" />
              <Tab label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  Applications
                  {unreadCount > 0 && (
                    <Badge badgeContent={unreadCount} color="error" sx={{ ml: 1 }} />
                  )}
                </Box>
              } />
              <Tab label="Companies" />
            </Tabs>
          </Paper>

          {currentTab === 0 && <AdvertisementsTab advertisements={advertisements} companies={companies} formatDate={formatDate} handleCreate={handleCreate} handleEdit={handleEdit} handleDelete={handleDelete} advertisement={templates.advertisement} />}
          {currentTab === 1 && <UsersTab users={users} formatDate={formatDate} handleCreate={handleCreate} handleEdit={handleEdit} handleDelete={handleDelete} user={templates.user} />}
          {currentTab === 2 && <ApplicationsTab applications={applications} advertisements={advertisements} companies={companies} formatDate={formatDate} handleCreate={handleCreate} handleEdit={handleEdit} handleDelete={handleDelete} handleDownloadCV={handleDownloadCV} handleDownloadCl={handleDownloadCl} handleMarkAsRead={handleMarkAsRead} handleMarkAllAsRead={handleMarkAllAsRead} application={templates.application} />}
          {currentTab === 3 && <CompaniesTab companies={companies} formatDate={formatDate} handleCreate={handleCreate} handleEdit={handleEdit} handleDelete={handleDelete} company={templates.company} />}

          <EditDialog open={editDialog.open} data={editDialog.data} users={users} advertisements={advertisements} companies={companies} onClose={() => setEditDialog({ open: false, data: null, name: null })} onSave={saveEdit} onChange={(key, value) => setEditDialog({ ...editDialog, data: { ...editDialog.data, [key]: value } })} />
          <DeleteDialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, id: null, name: null })} onConfirm={confirmDelete} />
          <CreateDialog open={createDialog.open} data={createDialog.data} users={users} advertisements={advertisements} companies={companies} onClose={() => setCreateDialog({ open: false, data: {}, name: null })} onSave={saveCreate} onChange={(key, value) => setCreateDialog({ ...createDialog, data: { ...createDialog.data, [key]: value } })} />
        </Container>
      </Box>
      <Footer />
    </>
  );
}
