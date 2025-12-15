import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  InputAdornment,
  useTheme,
  useMediaQuery,
  Fade,
} from "@mui/material";
import { CloudUpload, Email, Person, Phone, Send } from "@mui/icons-material";
import { useLocation } from "react-router-dom";
import imgApply from "../src/images/img2.png";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function ApplyJob() {
  const location = useLocation();
  const job = location.state;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    tel: "",
    cover_letter: "",
    cv: null,
    user_id: null,
    company_id: job?.company_id || null,
    advertisement_id: job?.id || null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const readFileAsBase64 = (file) =>
    new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result.split(",")[1]);
      r.onerror = reject;
      r.readAsDataURL(file);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.cv) return alert("Please upload your CV.");
    if (!formData.cover_letter)
      return alert("Please upload your cover letter.");

    // (optional) simple validations
    const isPdf = (f) => f && f.type === "application/pdf";
    const isUnder5MB = (f) => f && f.size <= 5 * 1024 * 1024;
    if (!isPdf(formData.cv) || !isPdf(formData.cover_letter))
      return alert("Only PDF files are accepted.");
    if (!isUnder5MB(formData.cv) || !isUnder5MB(formData.cover_letter))
      return alert("Each file must be a maximum of 5MB.");

    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      const [cvBase64, coverBase64] = await Promise.all([
        readFileAsBase64(formData.cv),
        readFileAsBase64(formData.cover_letter),
      ]);

      const payload = {
        ...formData,
        cv_base64: cvBase64,
        cover_letter_base64: coverBase64,
      };

      await fetch("http://localhost:3001/applications/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      setSubmitSuccess(true);
      setFormData((prev) => ({ ...prev, cv: null, cover_letter: null }));
    } catch (err) {
      console.error(err);
      alert("An error occurred while sending.");
    } finally {
      setIsSubmitting(false);
    }
  };

  async function fetchUser() {
    try {
      const response = await fetch("http://localhost:3001/users/me", {
        credentials: "include",
      });
      const user = await response.json();
      if (user) {
        setFormData({
          ...formData,
          name: user.name,
          email: user.email,
          tel: user.tel,
          user_id: user.id,
        });
      }
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f5f5f5 0%, #e8eaf6 50%, #f5f5f5 100%)",
        fontFamily: '"Outfit", sans-serif !important',
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* FIXED HEADER */}
      <Box
        sx={{
          fontFamily: '"Outfit", sans-serif !important',
          "& *": {
            fontFamily: '"Outfit", sans-serif !important',
          },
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

      {/* MAIN CONTENT */}
      <Container
        maxWidth="lg"
        sx={{
          fontFamily: '"Outfit", sans-serif !important',
          "& *": {
            fontFamily: '"Outfit", sans-serif !important',
          },
          flexGrow: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pt: 12,
          pb: 8,
        }}
      >
        <Paper
          elevation={16}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            minHeight: 650,
            width: "100%",
            maxWidth: 1200,
            boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
            border: "1px solid rgba(255,255,255,0.3)",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* --- IMAGE --- */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
              p: 4,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Fade in timeout={1000}>
              <Box
                component="img"
                src={imgApply}
                alt="Apply"
                sx={{
                  width: "90%",
                  height: "auto",
                  objectFit: "cover",
                  filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.25))",
                }}
              />
            </Fade>
          </Box>

          {/* --- FORM --- */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 3, md: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Typography
                variant="h3"
                fontWeight="bold"
                gutterBottom
                sx={{
                  background: "linear-gradient(135deg, #1976d2, #1565c0)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontSize: { xs: "2rem", md: "2.5rem" },
                }}
              >
                Apply Now
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Join our team and make a difference
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit}>
              {submitSuccess && (
                <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                  Your application has been successfully submitted!
                </Alert>
              )}

              {/* Form Fields */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: 3,
                  mb: 3,
                }}
              >
                <TextField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label="Phone Number"
                  name="tel"
                  type="tel"
                  value={formData.tel}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                  }}
                />
                 </Box>
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  fullWidth
                  required
                  sx={{mb:3}}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                  }}
                />
                
             

              <Typography
                variant="subtitle1"
                fontWeight="medium"
                gutterBottom
                sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 600 }}
              >
                CV (PDF only) *
              </Typography>
              <Button
                component="label"
                variant="outlined"
                fullWidth
                startIcon={<CloudUpload />}
                sx={{
                  py: 2,
                  mb: 3,
                  borderRadius: 2,
                  border: "2px dashed",
                  borderColor: "primary.main",
                }}
              >
                <input
                  type="file"
                  name="cv"
                  accept=".pdf"
                  onChange={handleChange}
                  hidden
                  required
                />
                {formData.cv
                  ? formData.cv.name
                  : "Click to upload your CV (PDF only)"}
              </Button>

              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="subtitle1"
                  fontWeight="medium"
                  gutterBottom
                  sx={{ fontFamily: '"Outfit", sans-serif', fontWeight: 600 }}
                >
                  Cover Letter (PDF only) *
                </Typography>
                <Button
                  component="label"
                  variant="outlined"
                  fullWidth
                  startIcon={<CloudUpload />}
                  sx={{
                    py: 2,
                    borderRadius: 2,
                    border: "2px dashed",
                    borderColor: "primary.main",
                    fontFamily: '"Outfit", sans-serif',
                    fontWeight: 500,
                    "&:hover": {
                      borderColor: "primary.dark",
                      backgroundColor: "rgba(25, 118, 210, 0.04)",
                    },
                  }}
                >
                  <input
                    type="file"
                    name="cover_letter"
                    accept=".pdf"
                    onChange={handleChange}
                    hidden
                    required
                  />
                  <Box textAlign="center">
                    <Typography
                      sx={{
                        fontFamily: '"Outfit", sans-serif',
                        fontWeight: 500,
                      }}
                    >
                      {formData.cover_letter
                        ? formData.cover_letter.name
                        : "Click to upload your cover letter"}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"Outfit", sans-serif',
                        color: "text.secondary",
                      }}
                    >
                      PDF only, max. 5MB
                    </Typography>
                  </Box>
                </Button>
              </Box>

              <Button
                type="submit"
                disabled={isSubmitting}
                variant="contained"
                fullWidth
                size="large"
                startIcon={!isSubmitting && <Send />}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: "bold",
                  background:
                    "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
                  },
                }}
              >
                {isSubmitting ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <CircularProgress size={22} sx={{ color: "white" }} />
                    Sending...
                  </Box>
                ) : (
                  "Submit My Application"
                )}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>

      {/* ✅ FOOTER AT THE BOTTOM */}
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