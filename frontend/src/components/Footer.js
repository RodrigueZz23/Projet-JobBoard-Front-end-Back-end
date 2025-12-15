// OK
import React from 'react'
import {
  Button,
  Typography,
  Box,
  Stack,
  Container,
  IconButton,
} from "@mui/material";
import {
  LinkedIn,
  Twitter,
  Facebook,
  Email,
  Phone,
} from "@mui/icons-material";

function footer() {
  return (
   <Box
          component="footer"
          sx={{
            backgroundColor: "#1a237e",
            color: "white",
            py: 6,
            mt: "auto",
            fontFamily: '"Outfit", sans-serif',
          }}
        >
          <Container maxWidth="lg">
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr 1fr" },
                gap: 4,
              }}
            >
              {/* Company Info */}
              <Box>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Outfit", sans-serif' }}>
                    JobBoard
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ mb: 2, opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}>
                  Connecting talented professionals with exceptional career
                  opportunities at JobBoard. Your future starts here.
                </Typography>
                <Box sx={{ display: "flex", gap: 1 }}>
                  <IconButton
                    sx={{
                      color: "white",
                      opacity: 0.8,
                      "&:hover": { opacity: 1 },
                    }}
                  >
                    <LinkedIn />
                  </IconButton>
                  <IconButton
                    sx={{
                      color: "white",
                      opacity: 0.8,
                      "&:hover": { opacity: 1 },
                    }}
                  >
                    <Twitter />
                  </IconButton>
                  <IconButton
                    sx={{
                      color: "white",
                      opacity: 0.8,
                      "&:hover": { opacity: 1 },
                    }}
                  >
                    <Facebook />
                  </IconButton>
                </Box>
              </Box>
  
              {/* Quick Links */}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontFamily: '"Outfit", sans-serif' }}>
                  Quick Links
                </Typography>
                <Stack spacing={1}>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    Browse Jobs
                  </Button>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    Companies
                  </Button>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    Career Advice
                  </Button>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    About Us
                  </Button>
                </Stack>
              </Box>
  
              {/* Resources */}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontFamily: '"Outfit", sans-serif' }}>
                  Resources
                </Typography>
                <Stack spacing={1}>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    Help Center
                  </Button>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    Privacy Policy
                  </Button>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    Terms of Service
                  </Button>
                  <Button
                    color="inherit"
                    sx={{ justifyContent: "flex-start", opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}
                  >
                    Contact
                  </Button>
                </Stack>
              </Box>
  
              {/* Contact Info */}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontFamily: '"Outfit", sans-serif' }}>
                  Contact
                </Typography>
                <Stack spacing={2}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Email sx={{ mr: 1, opacity: 0.8 }} fontSize="small" />
                    <Typography variant="body2" sx={{ opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}>
                      contact@jobboard.com
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Phone sx={{ mr: 1, opacity: 0.8 }} fontSize="small" />
                    <Typography variant="body2" sx={{ opacity: 0.8, fontFamily: '"Outfit", sans-serif' }}>
                      +1 (555) 123-4567
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Box>
  
            {/* Copyright */}
            <Box
              sx={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                mt: 4,
                pt: 3,
                textAlign: "center",
              }}
            >
              <Typography variant="body2" sx={{ opacity: 0.6, fontFamily: '"Outfit", sans-serif' }}>
                © {new Date().getFullYear()} JobBoard. All rights reserved.
              </Typography>
            </Box>
          </Container>
        </Box>
  )
}

export default footer