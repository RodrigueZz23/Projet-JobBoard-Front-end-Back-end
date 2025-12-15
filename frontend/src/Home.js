// OK
import * as React from "react";
import { useState, useEffect } from "react";

import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Box,
  Chip,
  Stack,
  Container,
  Fade,
  useScrollTrigger,
} from "@mui/material";
import {
  LocationOn,
  Schedule,
  Business,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import "./Home.css";
import logoatos from "../src/images/logoatos.jpg";
import Footer from "./components/Footer";
import Header from "./components/Header";
import No_Results_Message from "./components/No_Results_Message";
import Filters from "./components/Filters";

// Composant pour le bouton "back to top"
function ScrollTop(props) {
  const { children } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });
  const handleClick = () => {
     window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <Fade in={trigger}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{ position: "fixed", bottom: 16, right: 16 }}
      >
        {children}
      </Box>
    </Fade>
  );
}

export default function HomePage() {
  const [filteredData, setFilteredData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return formatDate(dateString);
  };



  return (
    <Box
      sx={{
        flexGrow: 1,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: '"Outfit", sans-serif',
        "& *": { fontFamily: '"Outfit", sans-serif !important' },
      }}
      className="job-board-container"
    >
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Box
        sx={{
          backgroundColor: "#f8f9fa",
          py: 8,
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 6 }}>
            <Typography
              variant="h3"
              sx={{ fontWeight: 700, color: "#1976d2", mb: 2 }}
            >
              Find Your Dream Job
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "text.secondary",
                mb: 4,
                maxWidth: 600,
                mx: "auto",
              }}
            >
              Discover the latest job opportunities at JobBoard and kickstart
              your career journey with us
            </Typography>

          </Box>

          {/* Filters Component */}
          <Filters onFilteredDataChange={setFilteredData} />
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 6, flexGrow: 1 }} id="back-to-top-anchor">
        <Typography variant="h4" sx={{ fontWeight: 600, color: "#333", mb: 2 }}>
          Latest Job Opportunities
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {filteredData.length}{" "}
          {filteredData.length === 1 ? "job" : "jobs"} available
        </Typography>

        {/* Job Cards Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr 1fr" },
            gap: 3,
          }}
        >
          {filteredData.map((item, i) => (
            <Card
              key={i}
              sx={{
                border: "1px solid #e0e0e0",
                borderRadius: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardMedia
                component="img"
                height="140"
                image={item.picture}
                alt={item.title}
              />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {item.title}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Business fontSize="small" color="action" />
                  <Typography variant="body2">{item.company}</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <LocationOn fontSize="small" color="action" />
                  <Typography variant="body2">
                    {item.isRemote ? `Remote • ${item.location}` : item.location}
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {item.description?.substring(0, 120) || ""}...
                </Typography>
                <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
                  {Array.isArray(item.skills) &&
                    item.skills.map((tag, index) => (
                      <Chip key={index} label={tag} size="small" color="primary" />
                    ))}
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2 }}>
                  <Schedule fontSize="small" color="action" />
                  <Typography variant="caption">
                    Published : {getTimeAgo(item.created_at)}
                  </Typography>
                </Stack>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Link
                  to={`/advertisement/${item.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <Button size="small">Learn more</Button>
                </Link>
                <Link
                  to={`/apply`}
                  state={item}
                  style={{ textDecoration: "none", color: "inherit", marginLeft: "auto" }}
                >
                  <Button size="small" variant="contained">
                    Apply
                  </Button>
                </Link>
              </CardActions>
            </Card>
          ))}
        </Box>

        {filteredData.length === 0 && <No_Results_Message filteredData={filteredData} isLoading={isLoading} />}
      </Container>

      <Footer />

      {/* Back to Top Button */}
      <ScrollTop>
        
      </ScrollTop>
    </Box>
  );
}
