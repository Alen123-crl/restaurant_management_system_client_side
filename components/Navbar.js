'use client'

import { Box, Typography, Collapse } from "@mui/material"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Navbar() {

  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  const defaultItems = [
    { label: "MENU", path: "/user/menu" },
    { label: "ABOUT", path: "/user/about" },
    { label: "BOOK A TABLE", path: "/user/booking", highlighted: true }
  ]

  const dropdownItems = [
    { label: "Menu", path: "/user/menu" },
    { label: "Reservation", path: "/user/booking" },
    { label: "About", path: "/user/about" },
    { label: "Contact", path: "/user/contact" },
    { label: "Blog", path: "/user/blog" }
  ]

  return (
    <Box
      sx={{
        position: "absolute",
        top: { xs: "16px", sm: "24px", md: "48px" },
        left: { xs: "50%", md: "48px" },
        transform: { xs: "translateX(-50%)", md: "none" },
        zIndex: 10,
        width: { xs: "calc(100% - 32px)", sm: "auto" },
        maxWidth: { xs: "100%", md: "none" }
      }}
    >
      {/* Main Navbar - Always Visible */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: "6px", sm: "8px", md: "12px" },
          p: { xs: "6px", sm: "8px" },
          background: "#0A0B0A",
          borderRadius: "12px",
          width: "100%"
        }}
      >

        {/* Menu Toggle */}
        <Box
          onClick={() => setMenuOpen(!menuOpen)}
          sx={{
            width: { xs: "36px", sm: "41px" },
            height: { xs: "36px", sm: "41px" },
            borderRadius: "8px",
            border: "1px solid rgba(239,231,210,0.15)",
            background: "rgba(24,24,24,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "5px",
            cursor: "pointer",
            transition: "0.2s",
            flexShrink: 0,

            "&:hover": {
              background: "rgba(24,24,24,0.8)"
            }
          }}
        >
          {[1,2,3].map((i)=>(
            <Box
              key={i}
              sx={{
                width: { xs: "16px", sm: "20px" },
                height: "1px",
                background: "#EFE7D2"
              }}
            />
          ))}
        </Box>

        {/* Logo */}
        <Typography
          onClick={() => router.push("/user")}
          sx={{
            fontFamily: "'Forum', serif",
            fontSize: { xs: "18px", sm: "20px", md: "24px" },
            color: "#EFE7D2",
            cursor: "pointer",
            px: { xs: 0.5, sm: 1 },
            userSelect: "none",
            flexShrink: 0
          }}
        >
          QITCHEN
        </Typography>

        {/* Default Menu Items - Always Visible on All Screens */}
        <Box
          sx={{
            display: "flex",
            gap: { xs: "2px", sm: "3px", md: "4px" },
            flexShrink: 1,
            overflow: "hidden"
          }}
        >
          {defaultItems.map((item) => (
            <Box
              key={item.label}
              onClick={() => router.push(item.path)}
              sx={{
                px: { xs: "6px", sm: "8px", md: "12px" },
                py: { xs: "8px", sm: "9px", md: "10px" },
                borderRadius: "8px",
                cursor: "pointer",
                border: item.highlighted
                  ? "1px solid rgba(239,231,210,0.15)"
                  : "none",
                background: item.highlighted
                  ? "rgba(24,24,24,0.5)"
                  : "transparent",

                transition: "0.2s",

                "&:hover": {
                  background: "rgba(24,24,24,0.5)"
                }
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: { xs: "8px", sm: "10px", md: "12px" },
                  letterSpacing: { xs: "0.5px", sm: "0.8px", md: "1px" },
                  textTransform: "uppercase",
                  color: "#EFE7D2",
                  whiteSpace: "nowrap"
                }}
              >
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>

      </Box>

      {/* Dropdown Menu - 5 Items When Toggled */}
      <Collapse in={menuOpen}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            mt: "8px",
            p: "16px",
            background: "#0A0B0A",
            border: "1px solid rgba(239,231,210,0.15)",
            borderRadius: "12px",
            width: "100%"
          }}
        >
          {dropdownItems.map((item) => (
            <Box
              key={item.label}
              onClick={() => {
                router.push(item.path)
                setMenuOpen(false)
              }}
              sx={{
                px: "16px",
                py: "12px",
                borderRadius: "8px",
                cursor: "pointer",
                background: "transparent",
                textAlign: "center",
                transition: "0.2s",

                "&:hover": {
                  background: "rgba(24,24,24,0.5)"
                }
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: { xs: "14px", md: "16px" },
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "#EFE7D2"
                }}
              >
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Collapse>

    </Box>
  )
}
