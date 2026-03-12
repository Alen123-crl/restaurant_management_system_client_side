'use client'

import { Box, Typography } from "@mui/material"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { blogApi } from "../services/allApi"
import { getImageUrl } from "../services/serverURL"

export default function BlogContent(){

  const router = useRouter()
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await blogApi.getAllBlogs()
        console.log('Blogs response:', response)
        console.log('First blog:', response[0])
        console.log('First blog fields:', Object.keys(response[0] || {}))
        console.log('First blog description:', response[0]?.description)
        console.log('First blog shortDescription:', response[0]?.shortDescription)
        console.log('First blog excerpt:', response[0]?.excerpt)
        setBlogs(response)
      } catch (error) {
        console.error('Failed to fetch blogs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchBlogs()
  }, [])

  const handleBlogClick = (blogId) => {
    router.push(`/user/blog/${blogId}`)
  }

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        height: { xs: "auto", md: "100%" },
        display: "flex",
        flexDirection: "column",
        gap: { xs: "16px", md: "16px" }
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
          gap: { xs: "48px", md: "80px" },
          overflowY: "auto"
        }}
      >
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: { xs: "12px", md: "16px" }
          }}
        >
          {/* Left Decoration */}
          <Box sx={{ display: "flex", alignItems: "center", gap: "7px" }}>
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
                width: { xs: "30px", md: "50px" },
                height: "1px",
                background: "rgba(239, 231, 210, 0.15)"
              }}
            />
          </Box>

          {/* Title */}
          <Typography
            sx={{
              fontFamily: "'Forum', serif",
              fontSize: { xs: "28px", md: "40px" },
              lineHeight: "120%",
              letterSpacing: "1px",
              textTransform: "uppercase",
              color: "#EFE7D2",
              textAlign: "center"
            }}
          >
            Behind the Scenes & Latest News
          </Typography>

          {/* Right Decoration */}
          <Box sx={{ display: "flex", alignItems: "center", gap: "7px" }}>
            <Box
              sx={{
                width: { xs: "30px", md: "50px" },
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

        {/* Blog Posts */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: { xs: "32px", md: "48px" }
          }}
        >
          {loading ? (
            <Typography sx={{ color: "#EFE7D2", textAlign: "center" }}>
              Loading blogs...
            </Typography>
          ) : blogs.length === 0 ? (
            <Typography sx={{ color: "#EFE7D2", textAlign: "center" }}>
              No blogs available
            </Typography>
          ) : (
            blogs.map((blog) => (
              <Box
                key={blog._id}
                onClick={() => handleBlogClick(blog._id)}
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: { xs: "24px", md: "48px" },
                  alignItems: "center",
                  cursor: "pointer",
                  transition: "transform 0.2s, opacity 0.2s",
                  '&:hover': {
                    transform: "translateX(8px)",
                    opacity: 0.8
                  }
                }}
              >
                {/* Image */}
                <Box
                  sx={{
                    width: { xs: "100%", sm: "280px" },
                    height: "210px",
                    borderRadius: "16px",
                    overflow: "hidden",
                    flexShrink: 0,
                    backgroundImage: blog.image 
                      ? `url(${getImageUrl(blog.image)})`
                      : "url(/1.jpg)",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                  }}
                />

                {/* Content */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                  }}
                >
                  {/* Date */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px"
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: "7px" }}>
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
                        fontFamily: "'Satoshi', sans-serif",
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
                  </Box>

                  {/* Title/Name */}
                  <Typography
                    sx={{
                      fontFamily: "'Forum', serif",
                      fontSize: { xs: "20px", md: "24px" },
                      lineHeight: "120%",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      color: "#EFE7D2"
                    }}
                  >
                    {blog.name || blog.title}
                  </Typography>

                  {/* Short Description */}
                  <Typography
                    sx={{
                      fontFamily: "'Satoshi', sans-serif",
                      fontSize: "16px",
                      fontWeight: 300,
                      lineHeight: "180%",
                      color: "rgba(245, 242, 234, 0.7)",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {blog.shortDescription || blog.excerpt || blog.description || blog.content?.substring(0, 150) + '...' || 'No description available'}
                  </Typography>
                </Box>
              </Box>
            ))
          )}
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
          gap: { xs: "12px", md: "16px" },
          flexWrap: "wrap"
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Satoshi', sans-serif",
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
            fontFamily: "'Satoshi', sans-serif",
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
            fontFamily: "'Satoshi', sans-serif",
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
