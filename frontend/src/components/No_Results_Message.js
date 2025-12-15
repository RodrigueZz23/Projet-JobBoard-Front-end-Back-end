import React from "react";
import { Box, Typography, Button } from "@mui/material";

function No_Results_Message({ filteredData, isLoading, resetFilters }) {
  if (isLoading || filteredData.length > 0) return null;

  return (
    <Box sx={{ textAlign: "center", py: 8 }}>
      <Typography
        variant="h6"
        color="text.secondary"
        gutterBottom
        sx={{ fontFamily: '"Outfit", sans-serif' }}
      >
        No jobs found matching your criteria
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 2, fontFamily: '"Outfit", sans-serif' }}
      >
        Try adjusting your filters or search terms
      </Typography>
      <Button
        variant="outlined"
        onClick={resetFilters}
        sx={{ mt: 1, fontFamily: '"Outfit", sans-serif' }}
      >
        Reset all filters
      </Button>
    </Box>
  );
}

export default No_Results_Message;
