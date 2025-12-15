import EditDialog from "./EditDialog";

export default function CreateDialog({
  open,
  data,
  users,
  advertisements,
  companies,
  onClose,
  onSave,
  onChange,
}) {
  return (
    <EditDialog
      open={open}
      data={data}
      users={users}
      advertisements={advertisements}
      companies={companies}
      onClose={onClose}
      onSave={onSave}
      onChange={onChange}
    />
  );
}
