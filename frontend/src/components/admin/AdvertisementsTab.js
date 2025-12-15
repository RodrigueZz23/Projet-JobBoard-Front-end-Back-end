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
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";

export default function AdvertisementsTab({
  advertisements,
  companies,
  formatDate,
  handleCreate,
  handleEdit,
  handleDelete,
  advertisement,
}) {
  return (
    <>
      <Button
        variant="contained"
        startIcon={<Add />}
        onClick={() => handleCreate(advertisement, "advertisements")}
        sx={{ mb: 2 }}
      >
        Add
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Title</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Salary</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Experience</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Type Contract</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Type Hybrid</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Type Work</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Start Date</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Created at</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Updated at</TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {advertisements.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.title}</TableCell>
                <TableCell>
                  {Array.isArray(companies)
                    ? companies.find((c) => String(c.id) === String(row.company_id))?.name || "Inconnu"
                    : "Inconnu"}
                </TableCell>
                <TableCell>{row.location}</TableCell>
                <TableCell>{row.salary} €</TableCell>
                <TableCell>{row.experience || 0} years</TableCell>
                <TableCell>
                  <Chip label={row.type_contract} size="small" color="primary" />
                </TableCell>
                <TableCell>
                  <Chip label={row.type_hybrid} size="small" color="info" />
                </TableCell>
                <TableCell>
                  <Chip label={row.type_work} size="small" color="secondary" />
                </TableCell>
                <TableCell>{row.start_date ? formatDate(row.start_date) : '-'}</TableCell>
                <TableCell>{formatDate(row.created_at)}</TableCell>
                <TableCell>{formatDate(row.updated_at)}</TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleEdit(row, "advertisements")}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(row.id, "advertisements")}>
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
