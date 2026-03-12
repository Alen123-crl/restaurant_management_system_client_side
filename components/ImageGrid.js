'use client'

import { Box, Typography } from "@mui/material"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import { useRouter } from "next/navigation"

export default function ImageGrid(){

  const router = useRouter()

  const gridItems = [
    { title: "MENU", image: "/1.jpg" },
    { title: "OUR RESTAURANT", image: "/2.jpg" },
    { title: "PRIVATE DINING", image: "/3.jpg" }
  ]

  return(
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        padding: "0px",
        gap: "15px",
        width: { xs: "100%", md: "420px" },
        height: { xs: "auto", md: "100%" },
        flex: "none"
      }}
    >
      {gridItems.map((item, index) => (
        <Box
          key={index}
          sx={{
            width: "100%",
            height: { xs: "250px", md: "auto" },
            flex: { xs: "none", md: "1" },
            borderRadius: "16px 16px 0px 16px",
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",
            "&:hover .image": {
              transform: "scale(1.05)"
            },
            "&:hover .card": {
              background: "rgba(10, 11, 10, 0.95)"
            }
          }}
          onClick={() => router.push("/user/rooms")}
        >
          {/* Image */}
          <Box
            className="image"
            sx={{
              position: "absolute",
              width: "100%",
              height: "100%",
              left: 0,
              top: 0,
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.7,
              transition: "transform 0.3s ease"
            }}
          />

          {/* Card */}
          <Box
            className="card"
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              padding: "12px 0px 0px 24px",
              gap: "32px",
              isolation: "isolate",
              position: "absolute",
              width: "auto",
              minWidth: "111px",
              height: "44px",
              right: 0,
              bottom: 0,
              background: "#0A0B0A",
              borderRadius: "24px 0px 0px 0px",
              transition: "background 0.3s ease"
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

            {/* Button Icon */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "flex-end",
                alignItems: "center",
                padding: "0px",
                gap: "12px",
                height: "32px",
                paddingRight: "16px",
                zIndex: 2
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Forum', serif",
                  fontStyle: "normal",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "100%",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "#EFE7D2",
                  whiteSpace: "nowrap"
                }}
              >
                {item.title}
              </Typography>

              <Box
                sx={{
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "6px 12px",
                  gap: "10px",
                  width: "32px",
                  height: "32px",
                  background: "rgba(24, 24, 24, 0.5)",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  borderRadius: "500px"
                }}
              >
                <ArrowForwardIcon sx={{ fontSize: 16, color: "#EFE7D2" }} />
              </Box>
            </Box>

          </Box>

        </Box>
      ))}

    </Box>
  )
}
