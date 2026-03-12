'use client'

import { Box } from "@mui/material"
import InstagramIcon from "@mui/icons-material/Instagram"
import FacebookIcon from "@mui/icons-material/Facebook"
import TwitterIcon from "@mui/icons-material/Twitter"

export default function SocialCard({ mobile }){

  const socials = [
    { icon: <InstagramIcon sx={{ fontSize: 18, color: "#EFE7D2" }} />, link: "#" },
    { icon: <FacebookIcon sx={{ fontSize: 18, color: "#EFE7D2" }} />, link: "#" },
    { icon: <TwitterIcon sx={{ fontSize: 18, color: "#EFE7D2" }} />, link: "#" }
  ]

  // Mobile version - horizontal layout
  if (mobile) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px 24px",
          gap: "12px",
          background: "#0A0B0A",
          border: "1px solid rgba(239, 231, 210, 0.15)",
          borderRadius: "16px",
          width: "fit-content"
        }}
      >
        {socials.map((social, index) => (
          <Box
            key={index}
            sx={{
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "6px 12px",
              gap: "10px",
              width: "40px",
              height: "40px",
              background: "rgba(24, 24, 24, 0.5)",
              border: "1px solid rgba(239, 231, 210, 0.15)",
              borderRadius: "500px",
              cursor: "pointer",
              "&:hover": {
                background: "rgba(24, 24, 24, 0.8)"
              }
            }}
            onClick={() => window.open(social.link, "_blank")}
          >
            {social.icon}
          </Box>
        ))}
      </Box>
    )
  }

  // Desktop version - with rounded corners
  return(
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        padding: "24px 16px 16px 24px",
        gap: "32px",
        isolation: "isolate",
        position: "absolute",
        width: "164px",
        height: "76px",
        right: 0,
        bottom: 0,
        background: "#0A0B0A",
        borderRadius: "24px 0px 0px 0px",
        zIndex: 3
      }}
    >
      {/* Rounded Edge Left */}
      <Box
        sx={{
          position: "absolute",
          width: "24px",
          height: "24px",
          left: "-24px",
          bottom: 0,
          "&::before": {
            content: '""',
            position: "absolute",
            width: "24px",
            height: "24px",
            background: "#0A0B0A",
            borderRadius: "0 0 24px 0"
          }
        }}
      />

      {/* Rounded Edge Top */}
      <Box
        sx={{
          position: "absolute",
          width: "24px",
          height: "24px",
          right: 0,
          top: "-24px",
          "&::before": {
            content: '""',
            position: "absolute",
            width: "24px",
            height: "24px",
            background: "#0A0B0A",
            borderRadius: "0 0 0 24px"
          }
        }}
      />

      {/* Socials */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: "0px",
          gap: "8px",
          width: "124px",
          height: "36px",
          zIndex: 2
        }}
      >
        {socials.map((social, index) => (
          <Box
            key={index}
            sx={{
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "6px 12px",
              gap: "10px",
              width: "36px",
              height: "36px",
              background: "rgba(24, 24, 24, 0.5)",
              border: "1px solid rgba(239, 231, 210, 0.15)",
              borderRadius: "500px",
              cursor: "pointer",
              "&:hover": {
                background: "rgba(24, 24, 24, 0.8)"
              }
            }}
            onClick={() => window.open(social.link, "_blank")}
          >
            {social.icon}
          </Box>
        ))}
      </Box>

    </Box>
  )
}
