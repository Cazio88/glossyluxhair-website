import React from "react";
import { Typography, Box, Stack, IconButton } from "@mui/material";
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      mt={12}
      py={{ xs: 5, sm: 6 }}
      px={{ xs: 3, sm: 5, md: 8 }}
      sx={{
        background: "linear-gradient(180deg,#fff7fa,#f7e6ee)",
        textAlign: { xs: "left", sm: "center" },
        borderTopLeftRadius: "40px",
        borderTopRightRadius: "40px",
        boxShadow: "0 -5px 40px rgba(0,0,0,0.05)",
      }}
    >
      <Stack
        spacing={2.2}
        alignItems={{ xs: "flex-start", sm: "center" }}
        textAlign={{ xs: "left", sm: "center" }}
      >
        <Typography
          variant="body2"
          sx={{
            color: "#5A4A33",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            letterSpacing: 1,
            fontSize: "0.9rem",
          }}
        >
          © {new Date().getFullYear()} <strong>GLOSSYLUXHAIR</strong>
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#6a5a43",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 400,
          }}
        >
          📍 Location: Winneba, North Campus, Ghana.
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#6a5a43",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 400,
          }}
        >
          📞 Contact: 0530557187
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          justifyContent={{ xs: "flex-start", sm: "center" }}
          flexWrap="wrap"
          mt={1}
        >
          <IconButton
            href="glossy_lux_hair"
            target="_blank"
            sx={{
              color: "#6a5a43",
              background: "#ffffff",
              boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
              transition: "all .25s ease",
              "&:hover": {
                color: "#b14b6d",
                background: "#fde6ee",
                transform: "translateY(-2px)",
              },
            }}
          >
            <Facebook/>
          </IconButton>

          <IconButton
            href="glossy_lux_hair"
            target="_blank"
            sx={{
              color: "#6a5a43",
              background: "#ffffff",
              boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
              transition: "all .25s ease",
              "&:hover": {
                color: "#b14b6d",
                background: "#fde6ee",
                transform: "translateY(-2px)",
              },
            }}
          >
            <Instagram />
          </IconButton>

          <IconButton
            href="glossy_lux_hair"
            target="_blank"
            sx={{
              color: "#6a5a43",
              background: "#ffffff",
              boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
              transition: "all .25s ease",
              "&:hover": {
                color: "#b14b6d",
                background: "#fde6ee",
                transform: "translateY(-2px)",
              },
            }}
          >
            <Twitter />
          </IconButton>
        </Stack>

        <Typography
          variant="body2"
          sx={{
            color: "#6a5a43",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 400,
            mt: 2,
          }}
        >
          <a
            href="/privacy-policy"
            style={{
              color: "#6a5a43",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Privacy Policy
          </a>{" "}
          |{" "}
          <a
            href="/terms-of-service"
            style={{
              color: "#6a5a43",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Terms of Service
          </a>
        </Typography>
      </Stack>
    </Box>
  );
};

export default Footer;