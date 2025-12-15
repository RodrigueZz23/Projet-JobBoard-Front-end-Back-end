import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  Stack,
  Chip,
  TextField,
} from "@mui/material";
import { FilterList, Search } from "@mui/icons-material";
import "@fontsource/outfit";

const popularLocations = ["Paris", "Lyon", "Marseille", "Toulouse", "Remote"];
const contractTypes = [
  { value: "CDI", label: "Permanent Contract (CDI)" },
  { value: "CDD", label: "Fixed-term Contract (CDD)" },
  { value: "Internship", label: "Internship" },
  { value: "Apprenticeship", label: "Apprenticeship" },
  { value: "Freelance", label: "Freelance" },
];
const workModes = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "on_site", label: "On Site" },
];
const workTypes = [
  { value: "full_time", label: "Full Time" },
  { value: "part_time", label: "Part Time" },
  { value: "contract", label: "Contract" },
  { value: "temporary", label: "Temporary" },
];

function Filters({ onFilteredDataChange }) {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    contractTypes: [],
    workModes: [],
    workTypes: [],
    minSalary: "",
  });

  // Charger les données depuis l'API
  useEffect(() => {
    async function fetchAds() {
      try {
        const res = await fetch("http://localhost:3001/advertisements");
        const datas = await res.json();
        setData(datas);
        setFilteredData(datas);
      } catch (e) {
        console.error(e);
      }
    }
    fetchAds();
  }, []);

  // Fonction pour filtrer les données selon les filtres
  useEffect(() => {
    let result = data;

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(searchLower) ||
          item.company?.toLowerCase().includes(searchLower) ||
          item.description?.toLowerCase().includes(searchLower) ||
          item.skills?.some((skill) =>
            skill?.toLowerCase().includes(searchLower)
          )
      );
    }

    if (filters.location) {
      result = result.filter(
        (item) =>
          item.location
            ?.toLowerCase()
            .includes(filters.location.toLowerCase()) ||
          (item.isRemote && filters.location.toLowerCase() === "remote")
      );
    }

    if (filters.contractTypes.length > 0) {
      result = result.filter((item) =>
        filters.contractTypes.includes(item.type_contract)
      );
    }

    if (filters.workModes.length > 0) {
      result = result.filter((item) =>
        filters.workModes.includes(item.type_hybrid)
      );
    }

    if (filters.workTypes.length > 0) {
      result = result.filter((item) =>
        filters.workTypes.includes(item.type_work)
      );
    }

    if (filters.minSalary) {
      result = result.filter(
        (item) => item.salary >= parseFloat(filters.minSalary)
      );
    }

    setFilteredData(result);
    if (onFilteredDataChange) {
      onFilteredDataChange(result);
    }
  }, [filters, data, onFilteredDataChange]);

  // Handlers
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
  };

  const handleContractTypeToggle = (value) => {
    setFilters((prev) => ({
      ...prev,
      contractTypes: prev.contractTypes.includes(value)
        ? prev.contractTypes.filter((t) => t !== value)
        : [...prev.contractTypes, value],
    }));
  };

  const handleWorkModeToggle = (value) => {
    setFilters((prev) => ({
      ...prev,
      workModes: prev.workModes.includes(value)
        ? prev.workModes.filter((m) => m !== value)
        : [...prev.workModes, value],
    }));
  };

  const handleWorkTypeToggle = (value) => {
    setFilters((prev) => ({
      ...prev,
      workTypes: prev.workTypes.includes(value)
        ? prev.workTypes.filter((t) => t !== value)
        : [...prev.workTypes, value],
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      location: "",
      contractTypes: [],
      workModes: [],
      workTypes: [],
      minSalary: "",
    });
  };

  return (
    <>
      {/* Search bar */}
      <Box
        sx={{
          display: "flex",
          maxWidth: 600,
          mx: "auto",
          mb: 3,
          backgroundColor: "white",
          borderRadius: 2,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          overflow: "hidden",
          "&:focus-within": {
            boxShadow: "0 6px 25px rgba(25, 118, 210, 0.15)",
          },
          transition: "all 0.3s ease",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: 2,
            flexGrow: 1,
          }}
        >
          <Search color="action" />
          <input
            type="text"
            placeholder="Search for jobs, companies, or keywords..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            style={{
              border: "none",
              outline: "none",
              padding: "16px 12px",
              fontSize: "16px",
              width: "100%",
              fontFamily: '"Outfit", sans-serif',
              backgroundColor: "transparent",
            }}
          />
        </Box>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#1976d2",
            borderRadius: 0,
            px: 4,
            fontWeight: 600,
            fontFamily: '"Outfit", sans-serif',
          }}
        >
          Search
        </Button>
      </Box>
      <Paper
        sx={{
          p: 3,
          borderRadius: 2,
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          fontFamily: "'Outfit', sans-serif !important",
        }}
      >
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              fontFamily: "'Outfit', sans-serif !important",
            }}
          >
            <FilterList sx={{ mr: 1 }} /> Quick Filters
          </Typography>
          <Button
            onClick={resetFilters}
            size="small"
            sx={{
              textTransform: "none",
              fontFamily: "'Outfit', sans-serif !important",
            }}
          >
            Clear all
          </Button>
        </Box>

        {/* Filters grid */}
        <Grid container spacing={2}>
          {/* Location */}
          <FormControl
            fullWidth
            size="small"
            sx={{ fontFamily: "'Outfit', sans-serif !important" }}
          >
            <InputLabel id="location-label">Location</InputLabel>
            <Select
              labelId="location-label"
              label="Location"
              value={filters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
            >
              <MenuItem value="">All locations</MenuItem>
              {popularLocations.map((loc) => (
                <MenuItem
                  key={loc}
                  value={loc}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                >
                  {loc}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Contract type */}
          <FormControl
            fullWidth
            size="small"
            sx={{ fontFamily: "'Outfit', sans-serif !important" }}
          >
            <InputLabel id="contract-type-label">Contract Type</InputLabel>
            <Select
              labelId="contract-type-label"
              label="Contract Type"
              multiple
              value={filters.contractTypes}
              renderValue={(selected) =>
                selected
                  .map(
                    (v) =>
                      contractTypes.find((ct) => ct.value === v)?.label || v
                  )
                  .join(", ")
              }
            >
              {contractTypes.map((type) => (
                <MenuItem
                  key={type.value}
                  value={type.value}
                  onClick={() => handleContractTypeToggle(type.value)}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                >
                  <Checkbox
                    checked={filters.contractTypes.includes(type.value)}
                  />{" "}
                  {type.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Work mode */}
          <FormControl
            fullWidth
            size="small"
            sx={{ fontFamily: "'Outfit', sans-serif !important" }}
          >
            <InputLabel id="work-mode-label">Work Mode</InputLabel>
            <Select
              labelId="work-mode-label"
              label="Work Mode"
              multiple
              value={filters.workModes}
              renderValue={(selected) =>
                selected
                  .map(
                    (v) => workModes.find((wm) => wm.value === v)?.label || v
                  )
                  .join(", ")
              }
            >
              {workModes.map((mode) => (
                <MenuItem
                  key={mode.value}
                  value={mode.value}
                  onClick={() => handleWorkModeToggle(mode.value)}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                >
                  <Checkbox checked={filters.workModes.includes(mode.value)} />{" "}
                  {mode.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Work Type */}
          <FormControl
            fullWidth
            size="small"
            sx={{ fontFamily: "'Outfit', sans-serif !important" }}
          >
            <InputLabel id="work-type-label">Work Type</InputLabel>
            <Select
              labelId="work-type-label"
              label="Work Type"
              multiple
              value={filters.workTypes}
              renderValue={(selected) =>
                selected
                  .map(
                    (v) => workTypes.find((wt) => wt.value === v)?.label || v
                  )
                  .join(", ")
              }
            >
              {workTypes.map((type) => (
                <MenuItem
                  key={type.value}
                  value={type.value}
                  onClick={() => handleWorkTypeToggle(type.value)}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                >
                  <Checkbox checked={filters.workTypes.includes(type.value)} />{" "}
                  {type.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Min Salary */}
          <TextField
            fullWidth
            size="small"
            label="Min Salary (€)"
            type="number"
            value={filters.minSalary}
            onChange={(e) => handleFilterChange("minSalary", e.target.value)}
            sx={{ fontFamily: "'Outfit', sans-serif !important" }}
          />
        </Grid>

        {/* Active filters */}
        {Object.values(filters).some((f) =>
          Array.isArray(f) ? f.length > 0 : f !== ""
        ) && (
          <Box sx={{ mt: 2 }}>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1, fontFamily: "'Outfit', sans-serif !important" }}
            >
              Active filters:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
              {filters.search && (
                <Chip
                  label={`Search: "${filters.search}"`}
                  size="small"
                  onDelete={() => handleFilterChange("search", "")}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                />
              )}
              {filters.location && (
                <Chip
                  label={`Location: ${filters.location}`}
                  size="small"
                  onDelete={() => handleFilterChange("location", "")}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                />
              )}
              {filters.contractTypes.map((value) => (
                <Chip
                  key={value}
                  label={
                    contractTypes.find((ct) => ct.value === value)?.label ||
                    value
                  }
                  size="small"
                  onDelete={() => handleContractTypeToggle(value)}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                />
              ))}
              {filters.workModes.map((value) => (
                <Chip
                  key={value}
                  label={
                    workModes.find((wm) => wm.value === value)?.label || value
                  }
                  size="small"
                  onDelete={() => handleWorkModeToggle(value)}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                />
              ))}
              {filters.workTypes.map((value) => (
                <Chip
                  key={value}
                  label={
                    workTypes.find((wt) => wt.value === value)?.label || value
                  }
                  size="small"
                  onDelete={() => handleWorkTypeToggle(value)}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                />
              ))}
              {filters.minSalary && (
                <Chip
                  label={`Min Salary: ${filters.minSalary}€`}
                  size="small"
                  onDelete={() => handleFilterChange("minSalary", "")}
                  sx={{ fontFamily: "'Outfit', sans-serif !important" }}
                />
              )}
            </Stack>
          </Box>
        )}
      </Paper>
    </>
  );
}

export default Filters;
