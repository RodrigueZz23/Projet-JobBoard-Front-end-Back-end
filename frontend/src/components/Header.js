import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
} from "@mui/material";
import { Menu as MenuIcon, AccountCircle, AdminPanelSettings, Logout, Person } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [user, setUser] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleProfileMenu = (event) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:3001/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
      setUser(null);
      handleProfileClose();
      window.location.href = '/';
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchUser();
    const handleUserUpdate = () => fetchUser();
    window.addEventListener('userUpdated', handleUserUpdate);
    return () => window.removeEventListener('userUpdated', handleUserUpdate);
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('http://localhost:3001/users/me', { credentials: 'include' });
      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "white",
        color: "text.primary",
        boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
        py: 1,
        fontFamily: '"Outfit", sans-serif',
      }}
    >
      <Toolbar>
        <Container maxWidth="lg" sx={{ display: "flex", alignItems: "center" }}>
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 800,
                color: "#1976d2",
                fontSize: "1.5rem",
              }}
            >
              <strong>
                <span>JOB</span>
                <span style={{ color: "#8e64f6" }}>BO</span>
                <span style={{ color: "#bae27a" }}>ARD</span>
              </strong>
            </Typography>
          </Box>

          {/* Desktop Menu */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 3,
              alignItems: "center",
            }}
          >
            {user ? (
              <>
                <Button
                  component={Link}
                  variant="contained"
                  to="/"
                  sx={{
                    backgroundColor: "#1976d2",
                    fontWeight: 600,
                    px: 3,
                    fontFamily: '"Outfit", sans-serif',
                  }}
                >
                  Find a Job
                </Button>
                <IconButton onClick={handleProfileMenu} sx={{ ml: 2 }}>
                  <Avatar sx={{ bgcolor: "#1976d2" }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={profileAnchorEl}
                  open={Boolean(profileAnchorEl)}
                  onClose={handleProfileClose}
                >
                  <MenuItem disabled>
                    <Typography variant="body2" fontWeight="bold">
                      {user.name}
                    </Typography>
                  </MenuItem>
                  <MenuItem disabled>
                    <Typography variant="caption" color="text.secondary">
                      {user.email}
                    </Typography>
                  </MenuItem>
                  {user.role === 'admin' ? (
                    <MenuItem component={Link} to="/admin" onClick={handleProfileClose}>
                      <AdminPanelSettings sx={{ mr: 1 }} />
                      Admin Panel
                    </MenuItem>
                  ) : (
                    <MenuItem component={Link} to="/edit-profile" onClick={handleProfileClose}>
                      <Person sx={{ mr: 1 }} />
                      Edit Profile
                    </MenuItem>
                  )}
                  <MenuItem onClick={handleLogout}>
                    <Logout sx={{ mr: 1 }} />
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  color="inherit"
                  sx={{ fontWeight: 600, color: "#1976d2" }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  color="inherit"
                  sx={{ fontWeight: 600, color: "#1976d2" }}
                >
                  Register
                </Button>
                <Button
                  component={Link}
                  variant="contained"
                  to="/"
                  sx={{
                    ml: 2,
                    backgroundColor: "#1976d2",
                    fontWeight: 600,
                    px: 3,
                    fontFamily: '"Outfit", sans-serif',
                  }}
                >
                  Find a Job
                </Button>
              </>
            )}
          </Box>

          {/* Mobile Menu */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="menu"
              onClick={handleMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              sx={{
                "& .MuiPaper-root": {
                  fontFamily: '"Outfit", sans-serif !important',
                },
                "& .MuiMenuItem-root": {
                  fontFamily: '"Outfit", sans-serif !important',
                },
              }}
            >
              <MenuItem component={Link} to="/" onClick={handleClose}>
                Home
              </MenuItem>
              {user ? (
                <>
                  <MenuItem disabled>
                    <Typography variant="body2" fontWeight="bold">
                      {user.name}
                    </Typography>
                  </MenuItem>
                  {user.role === 'admin' ? (
                    <MenuItem component={Link} to="/admin" onClick={handleClose}>
                      Admin Panel
                    </MenuItem>
                  ) : (
                    <MenuItem component={Link} to="/edit-profile" onClick={handleClose}>
                      Edit Profile
                    </MenuItem>
                  )}
                  <MenuItem onClick={() => { handleLogout(); handleClose(); }}>
                    Logout
                  </MenuItem>
                </>
              ) : (
                <>
                  <MenuItem component={Link} to="/login" onClick={handleClose}>
                    Login
                  </MenuItem>
                  <MenuItem component={Link} to="/register" onClick={handleClose}>
                    Register
                  </MenuItem>
                </>
              )}
            </Menu>
          </Box>
        </Container>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
