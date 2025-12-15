import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import { Search } from "@mui/icons-material";

function Search_Bar({ onSearchChange }) {
  const [filters, setFilters] = useState({ search: "" });

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));

    if (filterType === "search" && onSearchChange) {
      onSearchChange(value);
    }
  };

  const handleSearch = () => {
    console.log("Searching for:", filters.search);
    if (onSearchChange) onSearchChange(filters.search);
  };

  return (
    <Box
      sx={{
        display: "flex",
        maxWidth: 600,
        mx: "auto",
        backgroundColor: "white",
        borderRadius: 2,
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        overflow: "hidden",
        fontFamily: '"Outfit", sans-serif',
        "&:focus-within": {
          boxShadow: "0 6px 25px rgba(25, 118, 210, 0.15)",
        },
        transition: "all 0.3s ease",
      }}
      className="search-bar-container"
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
          className="search-input"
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
        onClick={handleSearch}
      >
        Search
      </Button>
    </Box>
  );
}

export default Search_Bar;
