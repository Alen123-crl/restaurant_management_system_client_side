'use client'

import { Box, Typography } from "@mui/material"

export default function BlogDetailContent({ blog }){

  if (!blog) {
    return (
      <Box sx={{ color: "#EFE7D2", p: 4 }}>
        Loading blog...
      </Box>
    )
  }

  // Parse sections from content
  const parseSections = () => {
    if (blog.sections && blog.sections.length > 0) {
      return blog.sections
    }
    
    if (!blog.content) return []
    
    const lines = blog.content.split('\n').filter(line => line.trim())
    const sections = []
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      const isHeading = line.length < 100 && (line === line.toUpperCase() || line.endsWith(':'))
      
      if (isHeading) {
        const heading = line
        let content = ''
        i++
        
        while (i < lines.length) {
          const nextLine = lines[i].trim()
          const nextIsHeading = nextLine.length < 100 && (nextLine === nextLine.toUpperCase() || nextLine.endsWith(':'))
          
          if (nextIsHeading) {
            i--
            break
          }
          
          content += (content ? ' ' : '') + nextLine
          i++
        }
        
        sections.push({ heading, content })
      } else {
        sections.push({ heading: null, content: line })
      }
    }
    
    return sections
  }

  const sections = parseSections()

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
      {/* Main Content Box */}
      <Box
        sx={{
          flex: 1,
          border: "1px solid rgba(239, 231, 210, 0.15)",
          borderRadius: "16px",
          p: { xs: "40px 24px", md: "80px 96px" },
          display: "flex",
          flexDirection: "column",
          gap: "80px",
          overflowY: "auto"
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "16px"
          }}
        >
          {/* Date Row */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: "16px"
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", padding: "7px 0px" }}>
              <Box
                sx={{
                  width: "8px",
                  height: "8px",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  transform: "rotate(-45deg)"
                }}
              />
              <Box
                sx={{
                  width: "20px",
                  height: "1px",
                  background: "rgba(239, 231, 210, 0.15)"
                }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: "'Satoshi'",
                fontStyle: "normal",
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "130%",
                letterSpacing: "1px",
                textTransform: "uppercase",
                color: "#EFE7D2"
              }}
            >
              {blog.date ? new Date(blog.date).toLocaleDateString('en-US', { 
                day: 'numeric', 
                month: 'short', 
                year: 'numeric' 
              }) : '24th Aug 2023'}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", padding: "7px 0px" }}>
              <Box
                sx={{
                  width: "20px",
                  height: "1px",
                  background: "rgba(239, 231, 210, 0.15)"
                }}
              />
              <Box
                sx={{
                  width: "8px",
                  height: "8px",
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  transform: "rotate(-45deg)"
                }}
              />
            </Box>
          </Box>

          {/* Main Title */}
          <Typography
            sx={{
              fontFamily: "'Forum'",
              fontStyle: "normal",
              fontWeight: 400,
              fontSize: { xs: "40px", md: "64px" },
              lineHeight: "110%",
              textAlign: "center",
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "#EFE7D2"
            }}
          >
            {blog.name || blog.title}
          </Typography>

          {/* Bottom decoration */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              padding: "7px 0px"
            }}
          >
            <Box
              sx={{
                width: "8px",
                height: "8px",
                border: "1px solid rgba(239, 231, 210, 0.15)",
                transform: "rotate(-45deg)"
              }}
            />
            <Box
              sx={{
                width: "20px",
                height: "1px",
                background: "rgba(239, 231, 210, 0.15)"
              }}
            />
            <Box
              sx={{
                width: "8px",
                height: "8px",
                border: "1px solid rgba(239, 231, 210, 0.15)",
                transform: "rotate(-45deg)"
              }}
            />
          </Box>
        </Box>

        {/* Content Sections */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "48px"
          }}
        >
          {sections.length > 0 ? (
            sections.map((section, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px"
                }}
              >
                {section.heading && (
                  <Typography
                    sx={{
                      fontFamily: "'Forum'",
                      fontStyle: "normal",
                      fontWeight: 400,
                      fontSize: { xs: "24px", md: "32px" },
                      lineHeight: "100%",
                      textTransform: "uppercase",
                      color: "#EFE7D2"
                    }}
                  >
                    {section.heading}
                  </Typography>
                )}
                
                {section.content && (
                  <Typography
                    sx={{
                      fontFamily: "'Satoshi'",
                      fontStyle: "normal",
                      fontWeight: 300,
                      fontSize: "16px",
                      lineHeight: "180%",
                      color: "rgba(245, 242, 234, 0.7)"
                    }}
                  >
                    {section.content}
                  </Typography>
                )}
              </Box>
            ))
          ) : blog.description ? (
            <Typography
              sx={{
                fontFamily: "'Satoshi'",
                fontStyle: "normal",
                fontWeight: 300,
                fontSize: "16px",
                lineHeight: "180%",
                color: "rgba(245, 242, 234, 0.7)"
              }}
            >
              {blog.description}
            </Typography>
          ) : null}
        </Box>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          border: "1px solid rgba(239, 231, 210, 0.15)",
          borderRadius: "16px",
          p: { xs: "16px 20px", md: "20px 24px" },
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: "16px"
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Satoshi'",
            fontStyle: "normal",
            fontWeight: 300,
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: "150%",
            color: "#EFE7D2"
          }}
        >
          By Pawel Gola
        </Typography>

        <Box
          sx={{
            width: "8px",
            height: "8px",
            border: "1px solid rgba(239, 231, 210, 0.15)",
            transform: "rotate(-45deg)"
          }}
        />

        <Typography
          sx={{
            fontFamily: "'Satoshi'",
            fontStyle: "normal",
            fontWeight: 300,
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: "150%",
            color: "#EFE7D2"
          }}
        >
          Licensing
        </Typography>

        <Box
          sx={{
            width: "8px",
            height: "8px",
            border: "1px solid rgba(239, 231, 210, 0.15)",
            transform: "rotate(-45deg)"
          }}
        />

        <Typography
          sx={{
            fontFamily: "'Satoshi'",
            fontStyle: "normal",
            fontWeight: 300,
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: "150%",
            color: "#EFE7D2"
          }}
        >
          Styleguide
        </Typography>
      </Box>
    </Box>
  )
}
