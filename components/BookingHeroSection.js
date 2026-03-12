'use client'

import { Box, Typography } from "@mui/material"
import Navbar from "./Navbar"

export default function BookingHeroSection(){

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        height: { xs: "400px", md: "100%" },
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        flexShrink: 0
      }}
    >
      {/* Background Image */}
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundImage: "url(/6.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: "absolute",
          height: { xs: "200px", md: "381px" },
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, #000000 100%)",
          opacity: 0.6
        }}
      />

      {/* Navbar */}
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}>
        <Navbar />
      </Box>

      {/* Title */}
      <Typography
        sx={{
          position: "absolute",
          width: { xs: "90%", md: "667px" },
          left: { xs: "5%", md: "66px" },
          bottom: { xs: "32px", md: "56px" },
          fontFamily: "'Forum', serif",
          fontSize: { xs: "56px", sm: "80px", md: "112px" },
          lineHeight: "100%",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#EFE7D2",
          zIndex: 2
        }}
      >
        BOOK A TABLE
      </Typography>
    </Box>
  )
}
