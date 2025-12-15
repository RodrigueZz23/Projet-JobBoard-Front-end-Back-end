import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { Add, Remove, CloudUpload } from "@mui/icons-material";

export default function EditDialog({
  open,
  data,
  users,
  advertisements,
  companies,
  onClose,
  onSave,
  onChange,
}) {
  if (!data) return null;

  const validateAndSave = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telRegex = /^[0-9+\s\-()]+$/;

    if (data.email && !emailRegex.test(data.email)) {
      alert("Format d'email invalide");
      return;
    }

    if (data.tel && !telRegex.test(data.tel)) {
      alert("Format de téléphone invalide (chiffres, +, -, espaces, parenthèses uniquement)");
      return;
    }

    onSave();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Modifier</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
          {Object.keys(data).map((key) => {
            if (key === "id" || key === "created_at" || key === "updated_at") return null;

            const value = data[key];

            if (key === "user_id") {
              return (
                <FormControl key={key} fullWidth>
                  <InputLabel>user</InputLabel>
                  <Select value={value || ""} label={key} onChange={(e) => onChange(key, e.target.value)}>
                    <MenuItem value="">Aucun</MenuItem>
                    {users.map((user) => (
                      <MenuItem key={user.id} value={user.id}>{user.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              );
            }

            if (key === "advertisement_id") {
              return (
                <FormControl key={key} fullWidth>
                  <InputLabel>advertisement</InputLabel>
                  <Select value={value || ""} label={key} onChange={(e) => onChange(key, e.target.value)}>
                    {advertisements.map((ad) => (
                      <MenuItem key={ad.id} value={ad.id}>{ad.title}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              );
            }

            if (key === "company_id") {
              return (
                <FormControl key={key} fullWidth>
                  <InputLabel>company</InputLabel>
                  <Select value={value || ""} label={key} onChange={(e) => onChange(key, e.target.value)}>
                    {companies.map((company) => (
                      <MenuItem key={company.id} value={company.id}>{company.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              );
            }

            if (key === "cv" || key === "cover_letter") {
              return (
                <Box key={key} sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 600 }}>
                    {key === "cv" ? "CV (PDF uniquement) *" : "Lettre de motivation (PDF uniquement) *"}
                  </Typography>
                  <Button component="label" variant="outlined" fullWidth startIcon={<CloudUpload />} sx={{ py: 2, borderRadius: 2, border: "2px dashed", borderColor: "primary.main", fontFamily: '"Outfit", sans-serif', fontWeight: 500, "&:hover": { borderColor: "primary.dark", backgroundColor: "rgba(25, 118, 210, 0.04)" } }}>
                    <input type="file" name={key} accept=".pdf" hidden onChange={(e) => {
                      const file = e.target.files[0];
                      const reader = new FileReader();
                      reader.onload = () => onChange(key, reader.result.split(",")[1]);
                      reader.readAsDataURL(file);
                    }} />
                    <Box textAlign="center">
                      <Typography sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 500 }}>
                        {value ? `${key}.pdf` : `Cliquez pour télécharger votre ${key === "cv" ? "CV" : "lettre de motivation"}`}
                      </Typography>
                      <Typography variant="caption" sx={{ fontFamily: '"Outfit", sans-serif', color: "text.secondary" }}>
                        PDF uniquement, max. 5MB
                      </Typography>
                    </Box>
                  </Button>
                </Box>
              );
            }

            const selectOptions = {
              type_hybrid: ["remote", "hybrid", "on_site"],
              type_work: ["full_time", "part_time", "contract", "temporary"],
              type_contract: ["CDI", "CDD", "Internship", "Apprenticeship", "Freelance"],
              state: ["sent", "viewed", "interview", "rejected", "accepted"],
            };

            if (selectOptions[key]) {
              return (
                <FormControl key={key} fullWidth>
                  <InputLabel>{key}</InputLabel>
                  <Select value={value || ""} label={key} onChange={(e) => onChange(key, e.target.value)}>
                    {selectOptions[key].map((option) => (
                      <MenuItem key={option} value={option}>{option}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              );
            }

            if (key === "experience" || key === "salary") {
              return (
                <TextField key={key} label={key} type="number" value={value || ""} onChange={(e) => onChange(key, e.target.value)} fullWidth inputProps={{ min: 0, step: key === "salary" ? 0.01 : 1 }} />
              );
            }

            if (key === "email") {
              return (
                <TextField key={key} label={key} type="email" value={value || ""} onChange={(e) => onChange(key, e.target.value)} fullWidth required />
              );
            }

            if (key === "tel") {
              return (
                <TextField key={key} label={key} type="tel" value={value || ""} onChange={(e) => onChange(key, e.target.value)} fullWidth pattern="[0-9+\s-()]+" />
              );
            }

            if (key.includes("date") || key === "start_date") {
              return (
                <TextField key={key} label={key} type="date" value={value ? value.split("T")[0] : ""} onChange={(e) => onChange(key, e.target.value)} fullWidth InputLabelProps={{ shrink: true }} />
              );
            }

            if (Array.isArray(value)) {
              return (
                <Box key={key}>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>{key}</Typography>
                  {value.map((item, index) => (
                    <Box key={index} sx={{ display: "flex", gap: 1, mb: 1 }}>
                      <TextField value={item} onChange={(e) => {
                        const newArray = [...value];
                        newArray[index] = e.target.value;
                        onChange(key, newArray);
                      }} fullWidth size="small" />
                      <IconButton size="small" color="error" onClick={() => onChange(key, value.filter((_, i) => i !== index))}>
                        <Remove />
                      </IconButton>
                    </Box>
                  ))}
                  <Button size="small" startIcon={<Add />} onClick={() => onChange(key, [...value, ""])}>Ajouter</Button>
                </Box>
              );
            }

            return (
              <TextField key={key} label={key} value={value || ""} onChange={(e) => onChange(key, e.target.value)} fullWidth multiline={key.includes("description")} rows={key.includes("description") ? 4 : 1} />
            );
          })}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button onClick={validateAndSave} variant="contained">Enregistrer</Button>
      </DialogActions>
    </Dialog>
  );
}
