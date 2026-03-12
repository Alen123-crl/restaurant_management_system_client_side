'use client'

import { Box } from "@mui/material"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { blogApi } from "../../../../services/allApi"
import BlogDetailHeroSection from "../../../../components/BlogDetailHeroSection"
import BlogDetailContent from "../../../../components/BlogDetailContent"

export default function BlogDetailPage(){

  const params = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await blogApi.getBlog(params.id)
        console.log('Blog detail response:', response)
        
        // Backend returns { message, blog }
        if (response.blog) {
          setBlog(response.blog)
        } else {
          setBlog(response)
        }
      } catch (error) {
        console.error('Failed to fetch blog:', error)
      } finally {
        setLoading(false)
      }
    }
    
    if (params.id) {
      fetchBlog()
    }
  }, [params.id])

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
        <BlogDetailHeroSection image={blog?.image} />
        <BlogDetailContent blog={blog} />
      </Box>
    </Box>
  )
}
