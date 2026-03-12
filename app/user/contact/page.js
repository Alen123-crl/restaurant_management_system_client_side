'use client'

import { Box } from "@mui/material"
import ContactHeroSection from "../../../components/ContactHeroSection"
import ContactContent from "../../../components/ContactContent"

export default function ContactPage(){

  return(
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        padding: { xs: "16px", md: "24px" },
        isolation: "isolate",
        position: "relative",
        width: "100vw",
        height: { xs: "auto", md: "100vh" },
        minHeight: { xs: "100vh", md: "auto" },
        bgcolor: "#0A0B0A",
        overflow: { xs: "auto", md: "hidden" }
      }}
    >
      {/* Main Wrapper */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "flex-start",
          padding: "0px",
          gap: "16px",
          width: "100%",
          height: { xs: "auto", md: "100%" },
          borderRadius: { xs: "16px", md: "0px 48px 48px 0px" },
          overflow: "hidden",
          flex: { xs: "none", md: "1" }
        }}
      >
        <ContactHeroSection />
        <ContactContent />
      </Box>
    </Box>
  )
}

