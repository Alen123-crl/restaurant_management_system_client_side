'use client'

import { Box } from "@mui/material"
import Navbar from "./Navbar"
import { getImageUrl } from "../services/serverURL"

export default function BlogDetailHeroSection({ image }){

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
          backgroundImage: image 
            ? `url(${getImageUrl(image)})`
            : "url(/3.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />

      {/* Navbar */}
      <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10 }}>
        <Navbar />
      </Box>
    </Box>
  )
}
