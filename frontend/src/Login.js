import { useState } from "react";
import imgLogin from "../src/images/img3.png";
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
import { Email, Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (loginError) setLoginError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoginError("");
    setLoginSuccess(false);

   try {
      const response = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });
      if (response.status != 200) {
        setLoginError('Wrong email or password, please try again')
      }
      else{
        setLoginSuccess(true);
        const data = await response.json();
        if (data.admin) {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }

    } catch (e) {
      console.error(e);
      setLoginError("Wrong email or password.");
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
        fontFamily: '"Outfit", sans-serif !important',
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER FIXÉ EN HAUT */}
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

      {/* CONTENU PRINCIPAL */}
      <Container
        maxWidth="lg"
        sx={{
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
            flexDirection: { xs: "column", md: "row" },
            minHeight: 600,
            width: "100%",
            maxWidth: 1200,
            background: "rgba(255,255,255,0.95)",
            boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
            border: "1px solid rgba(255,255,255,0.3)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* --- SECTION IMAGE --- */}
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
                src={imgLogin}
                alt="Login"
                sx={{
                  width: "90%",
                  height: "auto",
                  objectFit: "cover",
                  filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))",
                }}
              />
            </Fade>
          </Box>

          {/* --- SECTION FORMULAIRE --- */}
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
                Login
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sign in to your account
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit}>
              {loginSuccess && (
                <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
                  Login successful!
                </Alert>
              )}
              {loginError && (
                <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                  {loginError}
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
                  placeholder="Your password"
                />
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                {/* <Link href="#" color="primary" fontWeight="medium">
                  Forgot password?
                </Link> */}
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
                    Logging in...
                  </Box>
                ) : (
                  "Sign in"
                )}
              </Button>

              <Typography variant="body2" textAlign="center">
                Don't have an account?{" "}
                <Link href="/register" color="primary" fontWeight="medium">
                  Sign up
                </Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>

      {/* ✅ FOOTER EN BAS */}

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
