import {
  Button,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Chip,
  Box,
} from "@mui/material";
import { Add, Edit, Delete, Download, Visibility } from "@mui/icons-material";

export default function ApplicationsTab({
  applications,
  advertisements,
  companies,
  formatDate,
  handleCreate,
  handleEdit,
  handleDelete,
  handleDownloadCV,
  handleDownloadCl,
  handleMarkAsRead,
  handleMarkAllAsRead,
  application,
}) {
  return (
    <>
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleCreate(application, "applications")}>
          Add
        </Button>
        <Button variant="outlined" onClick={handleMarkAllAsRead}>
          Mark All as Read
        </Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Tel</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Advertisement</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>State</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Created at</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Updated at</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>CV</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Cover Letter</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Read</TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {applications.map((row) => (
              <TableRow key={row.id} hover sx={{ bgcolor: row.read ? "inherit" : "#ffebee" }}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.tel}</TableCell>
                <TableCell>
                  {Array.isArray(companies)
                    ? companies.find((c) => String(c.id) === String(row.company_id))?.name || "Inconnu"
                    : "Inconnu"}
                </TableCell>
                <TableCell>
                  {Array.isArray(advertisements)
                    ? advertisements.find((c) => String(c.id) === String(row.advertisement_id))?.title || "Inconnu"
                    : "Inconnu"}
                </TableCell>
                <TableCell>
                  <Chip label={row.state} size="small" color="info" />
                </TableCell>
                <TableCell>{formatDate(row.created_at)}</TableCell>
                <TableCell>{formatDate(row.updated_at)}</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleDownloadCV(row.id)}>
                    <Download />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleDownloadCl(row.id)}>
                    <Download />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <IconButton color={row.read ? "default" : "primary"} onClick={() => handleMarkAsRead(row.id)}>
                    <Visibility />
                  </IconButton>
                </TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleEdit(row, "applications")}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(row.id, "applications")}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
