import { useState } from "react";
import imgLoginRegister from "../src/images/img3.png";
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
  Link,
  Fade,
} from "@mui/material";
import {
  Email,
  Lock,
  Person,
  Visibility,
  VisibilityOff,
  LocalPhone
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    tel:""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === "confirmPassword" || name === "password") setPasswordError("");
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match");
      return false;
    }
    if (formData.password.length < 6) {
      setPasswordError("Password must be at least 6 characters long");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      const response = await fetch("http://localhost:3001/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (response.status !== 200) throw new Error("Registration error");

      setSubmitSuccess(true);
      navigate("/login");
    } catch (e) {
      console.error(e);
      setPasswordError("Error during registration. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f5f5f5 0%, #e8eaf6 50%, #f5f5f5 100%)",
        p: 0,
        fontFamily: '"Outfit", sans-serif !important',
        position: "relative",
        overflowX: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ✅ FIXED HEADER AT THE TOP */}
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
          fontFamily: '"Outfit", sans-serif !important',
          "& *": {
            fontFamily: '"Outfit", sans-serif !important',
          },
        }}
      >
        <Header />
      </Box>

      {/* ✅ MAIN CONTENT */}
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexGrow: 1,
          pt: 12, // space below header
          pb: 10, // space before footer
        }}
      >
        <Paper
          elevation={16}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            minHeight: 650,
            width: "100%",
            maxWidth: 1200,
            boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
            border: "1px solid rgba(255,255,255,0.3)",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* --- IMAGE SECTION --- */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
              p: 4,
            }}
          >
            <Fade in timeout={1000}>
              <Box
                component="img"
                src={imgLoginRegister}
                alt="Sign Up"
                sx={{
                  width: "90%",
                  height: "auto",
                  objectFit: "cover",
                  filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                }}
              />
            </Fade>
          </Box>

          {/* --- FORM SECTION --- */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 3, md: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              fontFamily: '"Outfit", sans-serif !important',
              "& *": {
                fontFamily: '"Outfit", sans-serif !important',
              },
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
                  fontSize: { xs: "2rem", md: "2.3rem" },
                  letterSpacing: "-0.5px",
                }}
              >
                Sign Up
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Create your personal account
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit}>
              {submitSuccess && (
                <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
                  Registration successful! Welcome aboard.
                </Alert>
              )}
              {passwordError && (
                <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                  {passwordError}
                </Alert>
              )}

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 2.5,
                  mb: 3,
                }}
              >
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                  }}
                  placeholder="Your full name"
                />
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="tel"
                  type="text"
                  value={formData.tel}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocalPhone sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                  }}
                  placeholder="Your phone number"
                />

                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                  }}
                  placeholder="your@email.com"
                />

                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment
                        position="end"
                        sx={{ cursor: "pointer" }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </InputAdornment>
                    ),
                  }}
                  placeholder="Create a secure password"
                />

                <TextField
                  fullWidth
                  label="Confirm Password"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: "#1976d2" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment
                        position="end"
                        sx={{ cursor: "pointer" }}
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </InputAdornment>
                    ),
                  }}
                  placeholder="Confirm your password"
                />
              </Box>

              <Button
                type="submit"
                disabled={isSubmitting}
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  py: 1.3,
                  mb: 2,
                  borderRadius: 2,
                  fontSize: "1rem",
                  fontWeight: "bold",
                  textTransform: "none",
                  background:
                    "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
                  },
                }}
              >
                {isSubmitting ? (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <CircularProgress
                      size={24}
                      sx={{ mr: 2, color: "white" }}
                    />
                    Creating account...
                  </Box>
                ) : (
                  "Sign Up"
                )}
              </Button>

              <Typography variant="body2" textAlign="center">
                Already have an account?{" "}
                <Link href="/login" color="primary" fontWeight="medium">
                  Log in
                </Link>
              </Typography>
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