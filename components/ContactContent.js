'use client'

import { Box, Typography } from "@mui/material"
import { useState, useEffect } from "react"
import { contactApi } from "../services/allApi"

export default function ContactContent(){

  const [openingHours, setOpeningHours] = useState([])
  const [contactInfo] = useState({
    address: "23 Glenfield Avenue, Paisley PA2 8DQ",
    phone: "+82 3334 1020(0)",
    email: "email@example.com",
    mapImage: "/8.png",
    socialLinks: {
      instagram: "#",
      facebook: "#",
      twitter: "#"
    }
  })

  useEffect(() => {
    fetchOpeningHours()
  }, [])

  const fetchOpeningHours = async () => {
    try {
      const hours = await contactApi.getOpeningHours()
      console.log('Opening hours response:', hours)
      setOpeningHours(hours)
    } catch (err) {
      console.error('Failed to fetch opening hours:', err)
    }
  }

  const images = ["/2.jpg", "/3.jpg", "/4.jpg", "/5.jpg"]

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        height: { xs: "auto", md: "100%" },
        display: "flex",
        flexDirection: "column",
        gap: { xs: "16px", md: "12px" }
      }}
    >

      {/* Row 1: Opening Hours (Left) + Images Grid (Right) */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: "16px", md: "12px" },
          flex: { xs: "none", md: 1 },
          minHeight: { xs: "auto", md: 0 }
        }}
      >

        {/* Opening Hours */}
        <Box
          sx={{
            flex: 1,
            minHeight: { xs: "300px", md: "auto" },
            border: "1px solid rgba(239, 231, 210, 0.15)",
            borderRadius: "16px",
            p: { xs: "20px", md: "20px" },
            display: "flex",
            flexDirection: "column",
            gap: "8px"
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Forum', serif",
              fontSize: { xs: "20px", md: "20px" },
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#EFE7D2",
              textAlign: "center",
              mb: 0.5
            }}
          >
            OPENING HOURS
          </Typography>

          {/* All Days - Same Layout */}
          {openingHours.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                py: 0.3
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: { xs: "12px", md: "12px" },
                  color: "rgba(239, 231, 210, 0.7)"
                }}
              >
                {item.day}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: { xs: "12px", md: "12px" },
                  color: item.isOpen ? "#EFE7D2" : "rgba(239, 231, 210, 0.5)"
                }}
              >
                {item.isOpen ? `${item.open} - ${item.close}` : "Closed"}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Images Grid - No Gaps */}
        <Box
          sx={{
            flex: 1,
            minHeight: { xs: "300px", md: "auto" },
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: "0px",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid rgba(239, 231, 210, 0.15)"
          }}
        >
          {images.map((img, index) => (
            <Box
              key={index}
              sx={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: { xs: "150px", md: "auto" }
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url(${img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />
            </Box>
          ))}
        </Box>

      </Box>

      {/* Row 2: Map (Left) + Get In Touch (Right) */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: "16px", md: "12px" },
          flex: { xs: "none", md: 1 },
          minHeight: { xs: "auto", md: 0 }
        }}
      >

        {/* Map */}
        <Box
          sx={{
            flex: 1,
            minHeight: { xs: "250px", md: "auto" },
            borderRadius: "16px",
            overflow: "hidden",
            position: "relative",
            border: "1px solid rgba(239, 231, 210, 0.15)"
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${contactInfo.mapImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "grayscale(100%)"
            }}
          />
        </Box>

        {/* Get In Touch */}
        <Box
          sx={{
            flex: 1,
            minHeight: { xs: "250px", md: "auto" },
            border: "1px solid rgba(239, 231, 210, 0.15)",
            borderRadius: "16px",
            p: { xs: "20px", md: "20px" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "12px"
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Forum', serif",
              fontSize: { xs: "20px", md: "20px" },
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#EFE7D2",
              textAlign: "center",
              mb: 0.5
            }}
          >
            GET IN TOUCH
          </Typography>

          {/* Address */}
          <Box>
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "10px", md: "10px" },
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "rgba(239, 231, 210, 0.5)",
                mb: 0.3
              }}
            >
              ADDRESS
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "12px", md: "12px" },
                lineHeight: "150%",
                color: "#EFE7D2"
              }}
            >
              {contactInfo.address}
            </Typography>
          </Box>

          {/* Phone */}
          <Box>
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "10px", md: "10px" },
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "rgba(239, 231, 210, 0.5)",
                mb: 0.3
              }}
            >
              PHONE
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "12px", md: "12px" },
                color: "#EFE7D2"
              }}
            >
              {contactInfo.phone}
            </Typography>
          </Box>

          {/* Email */}
          <Box>
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "10px", md: "10px" },
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "rgba(239, 231, 210, 0.5)",
                mb: 0.3
              }}
            >
              EMAIL
            </Typography>
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "12px", md: "12px" },
                color: "#EFE7D2"
              }}
            >
              {contactInfo.email}
            </Typography>
          </Box>

          {/* Social Links */}
          <Box>
            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "10px", md: "10px" },
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "rgba(239, 231, 210, 0.5)",
                mb: 0.5
              }}
            >
              FOLLOW
            </Typography>
            <Box sx={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              {Object.entries(contactInfo.socialLinks).map(([platform, link]) => (
                <Box
                  key={platform}
                  component="a"
                  href={link}
                  target="_blank"
                  sx={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    border: "1px solid rgba(239, 231, 210, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "0.2s",
                    textDecoration: "none",
                    "&:hover": {
                      background: "rgba(239, 231, 210, 0.1)",
                      borderColor: "rgba(239, 231, 210, 0.3)"
                    }
                  }}
                >
                  <Typography sx={{ fontSize: "11px", color: "#EFE7D2" }}>
                    {platform[0].toUpperCase()}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

      </Box>

    </Box>
  )
}
