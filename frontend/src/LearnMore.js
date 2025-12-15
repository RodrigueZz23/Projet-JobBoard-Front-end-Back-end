import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Chip,
  Stack,
  Button,
  Divider,
  Paper,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BusinessIcon from "@mui/icons-material/Business";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function LearnMore() {
  const { adId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState([]);


  async function fetchData(id){
    try{
      const res = await fetch(`http://localhost:3001/advertisements/${id}`)
      const resJson = await res.json();
      setData(resJson);
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    fetchData(adId);
  }, [adId]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getTypeHybridLabel = (type) => {
    const map = { remote: "Remote", hybrid: "Hybrid", onsite: "On site" };
    return map[type] || type;
  };

  if (!data[0]) return <Typography sx={{ p: 4 }}>No job data</Typography>;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(135deg, #f5f5f5 0%, #e8eaf6 50%, #f5f5f5 100%)",
        fontFamily: '"Outfit", sans-serif !important',
        "& *": {
          fontFamily: '"Outfit", sans-serif !important',
        },
      }}
    >
      {/* Header fixé */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 1000,
          backgroundColor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <Header />
      </Box>

      {/* Contenu principal */}
      <Box sx={{ flexGrow: 1, pt: 12, pb: 8 }}>
        <Container maxWidth="md">
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{ mb: 3, fontWeight: 500 }}
          >
            Back
          </Button>

          <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
            {/* Header du job */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                mb: 2,
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {data[0].title}
              </Typography>
              {data[0].isUrgent && <Chip label="Urgent" color="error" />}
            </Box>

            {/* Infos entreprise & localisation */}
            <Stack direction="row" spacing={3} sx={{ mb: 3 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <BusinessIcon color="action" />
                <Typography sx={{ fontWeight: 500 }}>
                  {data[0].company}
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <LocationOnIcon color="action" />
                <Typography>
                  {data[0].isRemote
                    ? `Remote • ${data[0].location}`
                    : data[0].location}
                </Typography>
              </Stack>
            </Stack>

            {/* Type d'emploi */}
            <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
              <Chip
                label={getTypeHybridLabel(data[0].type_hybrid)}
                variant="outlined"
              />
              <Chip label={data[0].type_work} variant="outlined" />
            </Stack>

            <Divider sx={{ my: 3 }} />

            {/* Description, salaire et compétences */}
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Salary
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <AttachMoneyIcon color="action" />
                  <Typography
                    variant="h6"
                    color="primary"
                    sx={{ fontWeight: 600 }}
                  >
                    {data[0].salary}
                  </Typography>
                </Stack>
              </Box>

              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Description
                </Typography>
                <Typography
                  sx={{
                    lineHeight: 1.7,
                    color: "text.secondary",
                    whiteSpace: "pre-line",
                  }}
                >
                  {data[0].full_description}
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Required Skills
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                  {data[0].skills.map((skill, index) => (
                    <Chip key={index} label={skill} color="primary" />
                  ))}
                </Stack>
              </Box>

              <Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CalendarTodayIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    Posted on {formatDate(data[0].created_at)}
                  </Typography>
                </Stack>
              </Box>
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Link
              to={`/apply`}
              state={data[0]}
              style={{ textDecoration: "none" }}
            >
              <Button
                variant="contained"
                size="large"
                fullWidth
                sx={{ fontWeight: 600 }}
              >
                Apply Now
              </Button>
            </Link>
          </Paper>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          mt: "auto",
          backgroundColor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 -4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <Footer />
      </Box>
    </Box>
  );
}
