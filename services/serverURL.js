// Base URL for API endpoints
export const BASE_URL = process.env.NEXT_PUBLIC_API_URL

// Helper function to get base URL for images (remove /api from the end)
const getImageBaseUrl = () => {
  if (!BASE_URL) return 'http://localhost:3000'
  return BASE_URL.replace('/api', '')
}

// Helper function to get full image URL
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null
  const imageBase = getImageBaseUrl()
  return `${imageBase}/uploads/${encodeURIComponent(imagePath)}`
}

// API endpoints
export const ENDPOINTS = {
  MENU: '/menu',
  CATEGORIES: '/categories',
  ITEMS: '/menu/items'
}
