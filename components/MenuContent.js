'use client'

import { Box, Typography, Button } from "@mui/material"
import { useState, useEffect } from "react"
import { menuApi } from "../services/allApi"
import { getImageUrl } from "../services/serverURL"

export default function MenuContent(){

  const [menuData, setMenuData] = useState([])
  const [visibleItems, setVisibleItems] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMenuData()
  }, [])

  const fetchMenuData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Fetch all menu items with populated category
      const items = await menuApi.getAllMenu()
      
      console.log('Menu items:', items)
      console.log('First item image:', items[0]?.image)
      
      // Group items by category
      const grouped = items.reduce((acc, item) => {
        const categoryName = item.category?.name || 'Uncategorized'
        if (!acc[categoryName]) {
          acc[categoryName] = []
        }
        acc[categoryName].push(item)
        return acc
      }, {})
      
      // Convert to array format
      const menuArray = Object.keys(grouped).map(categoryName => ({
        category: categoryName,
        items: grouped[categoryName]
      }))
      
      setMenuData(menuArray)
      
      // Initialize visible items to 3 for each category
      const initialVisible = {}
      menuArray.forEach(cat => {
        initialVisible[cat.category] = 3
      })
      setVisibleItems(initialVisible)
      
    } catch (err) {
      console.error('Failed to fetch menu:', err)
      setError('Failed to load menu')
      setMenuData([])
    } finally {
      setLoading(false)
    }
  }

  const handleShowMore = (category) => {
    setVisibleItems(prev => ({
      ...prev,
      [category]: prev[category] + 3
    }))
  }

  return(
    <Box
      sx={{
        width: { xs: "100%", md: "50%" },
        height: { xs: "auto", md: "100%" },
        display: "flex",
        flexDirection: "column",
        gap: { xs: "48px", md: "96px" },
        overflowY: { xs: "visible", md: "auto" },
        pr: { xs: 0, md: 2 },
        "&::-webkit-scrollbar": {
          width: "8px"
        },
        "&::-webkit-scrollbar-track": {
          background: "rgba(239, 231, 210, 0.1)",
          borderRadius: "4px"
        },
        "&::-webkit-scrollbar-thumb": {
          background: "rgba(239, 231, 210, 0.3)",
          borderRadius: "4px",
          "&:hover": {
            background: "rgba(239, 231, 210, 0.5)"
          }
        }
      }}
    >
      {/* Loading State */}
      {loading && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography sx={{ fontFamily: "'Satoshi', sans-serif", fontSize: "14px", color: "rgba(239, 231, 210, 0.7)" }}>
            Loading menu...
          </Typography>
        </Box>
      )}

      {/* Error State */}
      {error && !loading && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography sx={{ fontFamily: "'Satoshi', sans-serif", fontSize: "14px", color: "rgba(239, 231, 210, 0.7)" }}>
            {error}
          </Typography>
        </Box>
      )}

      {/* All Categories */}
      {!loading && menuData.map((categoryData, catIndex) => (
        <Box key={catIndex} sx={{ display: "flex", flexDirection: "column", gap: { xs: "32px", md: "48px" } }}>
          
          {/* Category Heading with Decorative Lines */}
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

            {/* Category Name */}
            <Typography
              sx={{
                fontFamily: "'Forum', serif",
                fontSize: { xs: "24px", md: "32px" },
                letterSpacing: { xs: "0.5px", md: "1px" },
                textTransform: "uppercase",
                color: "#EFE7D2",
                whiteSpace: "nowrap"
              }}
            >
              {categoryData.category}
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

          {/* Items List */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: "24px", md: "32px" } }}>
            {categoryData.items.slice(0, visibleItems[categoryData.category] || 3).map((item) => (
              <Box
                key={item._id}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: { xs: "16px", md: "24px" }
                }}
              >
                {/* Item Image */}
                <Box
                  sx={{
                    width: { xs: "80px", sm: "100px", md: "150px" },
                    height: { xs: "53px", sm: "67px", md: "100px" },
                    borderRadius: { xs: "8px", md: "12px" },
                    background: "#0A0B0A",
                    flexShrink: 0,
                    backgroundImage: item.image 
                      ? `url(${getImageUrl(item.image)})` 
                      : 'url(/1.jpg)',
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                  }}
                />

                {/* Item Details */}
                <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
                  {/* Name and Price Row */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "flex-end",
                      gap: { xs: "8px", md: "16px" }
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Forum', serif",
                        fontSize: { xs: "16px", sm: "18px", md: "22px" },
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        color: "#EFE7D2"
                      }}
                    >
                      {item.name}
                    </Typography>

                    {/* Dotted Line */}
                    <Box
                      sx={{
                        flex: 1,
                        height: "1px",
                        borderTop: "1px dashed rgba(239, 231, 210, 0.15)",
                        alignSelf: "flex-end",
                        mb: { xs: "3px", md: "4px" }
                      }}
                    />

                    <Typography
                      sx={{
                        fontFamily: "'Forum', serif",
                        fontSize: { xs: "16px", sm: "18px", md: "22px" },
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        color: "#EFE7D2",
                        flexShrink: 0
                      }}
                    >
                      ${item.price}
                    </Typography>
                  </Box>

                  {/* Description */}
                  <Typography
                    sx={{
                      fontFamily: "'Satoshi', sans-serif",
                      fontSize: { xs: "11px", sm: "12px", md: "14px" },
                      lineHeight: "150%",
                      color: "rgba(245, 242, 234, 0.7)"
                    }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              </Box>
            ))}

            {/* Show More Button */}
            {categoryData.items.length > (visibleItems[categoryData.category] || 3) && (
              <Button
                onClick={() => handleShowMore(categoryData.category)}
                sx={{
                  alignSelf: "center",
                  px: { xs: 3, md: 4 },
                  py: { xs: 1, md: 1.5 },
                  border: "1px solid rgba(239, 231, 210, 0.15)",
                  borderRadius: "8px",
                  color: "#EFE7D2",
                  fontFamily: "'Satoshi', sans-serif",
                  fontSize: { xs: "11px", md: "12px" },
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  "&:hover": {
                    background: "rgba(239, 231, 210, 0.1)",
                    borderColor: "rgba(239, 231, 210, 0.3)"
                  }
                }}
              >
                Show More
              </Button>
            )}
          </Box>

        </Box>
      ))}
    </Box>
  )
}
