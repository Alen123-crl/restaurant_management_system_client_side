'use client'

import { Box, Typography } from "@mui/material"
import StarIcon from "@mui/icons-material/Star"

export default function AboutContent(){

  const awards = [
    { title: "Trip Advisor", subtitle: "Best Steak House Prague" },
    { title: "Michelin Guide", subtitle: "Best Steak House Prague" },
    { title: "Star Dining", subtitle: "Best Steak House Prague" }
  ]

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        height: { xs: "auto", md: "100%" },
        display: "flex",
        flexDirection: "column",
        gap: "16px"
      }}
    >

      {/* Row 1 */}
      <Box
        sx={{
          display: "flex",
          gap: "16px",
          flex: 2
        }}
      >

        {/* Text Card */}
        <Box
          sx={{
            flex: 1,
            border: "1px solid rgba(239,231,210,0.15)",
            borderRadius: "16px",
            p: { xs: "24px", md: "32px" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Forum', serif",
              fontSize: { xs: "24px", md: "28px" },
              lineHeight: "120%",
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "#EFE7D2"
            }}
          >
            Sushi Artistry Redefined
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 300,
              fontSize: { xs: "13px", md: "14px" },
              lineHeight: "160%",
              color: "#EFE7D2"
            }}
          >
            Where culinary craftsmanship meets modern elegance. Indulge in the
            finest sushi, expertly curated to elevate your dining experience.
          </Typography>
        </Box>

        {/* Image */}
        <Box
          sx={{
            flex: 1,
            borderRadius: "16px",
            overflow: "hidden",
            position: "relative"
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: 'url("/3.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          />
        </Box>

      </Box>

      {/* Row 2 Awards */}
      <Box
        sx={{
          display: "flex",
          gap: "16px",
          flex: 0.8
        }}
      >
        {awards.map((award,index)=>(
          <Box
            key={index}
            sx={{
              flex: 1,
              border: "1px solid rgba(239,231,210,0.15)",
              borderRadius: "16px",
              p: { xs: "12px", md: "16px" },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px"
            }}
          >
            <Box sx={{ display: "flex", gap: "3px" }}>
              {[1,2,3,4,5].map(star=>(
                <StarIcon key={star} sx={{ fontSize: 12, color:"#EFE7D2"}}/>
              ))}
            </Box>

            <Typography
              sx={{
                fontFamily: "'Forum', serif",
                fontSize: { xs: "14px", md: "18px" },
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                color:"#EFE7D2",
                textAlign:"center"
              }}
            >
              {award.title}
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Satoshi', sans-serif",
                fontSize: { xs: "8px", md: "10px" },
                letterSpacing: "0.5px",
                textTransform: "uppercase",
                color:"rgba(245,242,234,0.7)",
                textAlign:"center"
              }}
            >
              {award.subtitle}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Row 3 */}
      <Box
        sx={{
          display: "flex",
          gap: "16px",
          flex: 1
        }}
      >

        {/* Image */}
        <Box
          sx={{
            flex: 1,
            borderRadius: "16px",
            overflow: "hidden",
            position: "relative"
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: 'url("/4.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          />
        </Box>

        {/* Story */}
        <Box
          sx={{
            flex: 1,
            border: "1px solid rgba(239,231,210,0.15)",
            borderRadius: "16px",
            p: { xs: "20px", md: "28px" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "16px"
          }}
        >

          <Typography
            sx={{
              fontFamily: "'Forum', serif",
              fontSize: { xs: "16px", md: "20px" },
              letterSpacing: "1px",
              textTransform: "uppercase",
              color:"#EFE7D2",
              textAlign:"center"
            }}
          >
            Our Story
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Satoshi', sans-serif",
              fontWeight: 300,
              fontSize: { xs: "12px", md: "14px" },
              lineHeight: "160%",
              color:"#EFE7D2",
              textAlign:"center"
            }}
          >
            Founded with a passion for culinary excellence, Qitchen's journey
            began in the heart of Prague. Over years, it evolved into a haven
            for sushi enthusiasts, celebrated for its artful mastery and
            devotion to redefining gastronomy.
          </Typography>

        </Box>

      </Box>

    </Box>
  )
}