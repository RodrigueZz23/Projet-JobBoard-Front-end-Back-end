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
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";

export default function CompaniesTab({
  companies,
  formatDate,
  handleCreate,
  handleEdit,
  handleDelete,
  company,
}) {
  return (
    <>
      <Button
        variant="contained"
        startIcon={<Add />}
        onClick={() => handleCreate(company, "companies")}
        sx={{ mb: 2 }}
      >
        Add
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Tel</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Website</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Created at</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Updated at</TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {companies.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.location}</TableCell>
                <TableCell>{row.tel}</TableCell>
                <TableCell>{row.website}</TableCell>
                <TableCell>{formatDate(row.created_at)}</TableCell>
                <TableCell>{formatDate(row.updated_at)}</TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleEdit(row, "companies")}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(row.id, "companies")}>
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
