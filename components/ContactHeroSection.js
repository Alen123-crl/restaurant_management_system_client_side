'use client'

import { Box, Typography } from "@mui/material"
import Navbar from "./Navbar"

export default function ContactHeroSection(){

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        minHeight: { xs: "60vh", md: "100%" },
        height: { xs: "auto", md: "100%" },
        background: "#000",
        borderRadius: "16px",
        position: "relative",
        flex: { xs: "none", md: "1" },
        overflow: "hidden"
      }}
    >
      {/* Background Image */}
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          left: 0,
          top: 0,
          backgroundImage: 'url("/1.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.85
        }}
      />

      {/* Gradient */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: { xs: "300px", md: "380px" },
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 100%)",
          opacity: 0.7
        }}
      />

      <Navbar />

      {/* Title */}
      <Typography
        sx={{
          position: "absolute",
          left: { xs: "24px", md: "67px" },
          bottom: { xs: "24px", md: "44px" },
          fontFamily: "'Forum', serif",
          fontSize: { xs: "clamp(48px, 12vw, 80px)", md: "clamp(80px, 10vw, 112px)" },
          lineHeight: "100%",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#EFE7D2",
          zIndex: 2
        }}
      >
        CONTACT
      </Typography>
    </Box>
  )
}
