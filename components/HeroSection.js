'use client'

import { Box, Typography } from "@mui/material"
import Navbar from "./Navbar"
import SocialCard from "./SocialCard"

export default function HeroSection(){

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "calc(100% - 436px)" },
        minHeight: { xs: "60vh", md: "100%" },
        height: { xs: "auto", md: "100%" },
        background: "#000000",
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
          backgroundImage: 'url("/background.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.8
        }}
      />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: "absolute",
          height: { xs: "300px", md: "534px" },
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          opacity: 0.6
        }}
      />

      {/* Navbar */}
      <Navbar />

      {/* Hero Title */}
      <Typography
        sx={{
          position: "absolute",
          maxWidth: "90%",
          left: { xs: "24px", md: "77px" },
          bottom: { xs: "24px", md: "100px" },
          fontFamily: "'Forum', serif",
          fontWeight: 400,
          fontSize: { xs: "clamp(36px, 10vw, 60px)", md: "clamp(80px, 8vw, 140px)" },
          lineHeight: "100%",
          letterSpacing: "3px",
          textTransform: "uppercase",
          color: "#EFE7D2",
          zIndex: 2
        }}
      >
        SUSHI <br /> SENSATION
      </Typography>

      {/* Social Card - Desktop Only */}
      <Box sx={{ display: { xs: "none", md: "block" } }}>
        <SocialCard />
      </Box>

    </Box>
  )
}
