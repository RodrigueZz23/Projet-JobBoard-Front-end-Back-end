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

export default function UsersTab({
  users,
  formatDate,
  handleCreate,
  handleEdit,
  handleDelete,
  user,
}) {
  return (
    <>
      <Button
        variant="contained"
        startIcon={<Add />}
        onClick={() => handleCreate(user, "users")}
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
              <TableCell sx={{ fontWeight: 700 }}>Tel</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Created at</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Updated at</TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.tel}</TableCell>
                <TableCell>{formatDate(row.created_at)}</TableCell>
                <TableCell>{formatDate(row.updated_at)}</TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleEdit(row, "users")}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(row.id, "users")}>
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
