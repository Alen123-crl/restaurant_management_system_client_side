import { BASE_URL } from './serverURL'

// Common API utility functions
export const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    })

    const data = await response.json()

    if (!response.ok) {
      // Throw error with backend message
      const error = new Error(data.message || `API Error: ${response.status} ${response.statusText}`)
      error.response = { data, status: response.status }
      throw error
    }

    return data
  } catch (error) {
    console.error('API Request Failed:', error)
    throw error
  }
}

export const get = (endpoint, options = {}) => {
  console.log('GET request to:', `${BASE_URL}${endpoint}`)
  return apiRequest(endpoint, { method: 'GET', ...options })
}

export const post = (endpoint, data, options = {}) => {
  return apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
    ...options
  })
}

export const put = (endpoint, data, options = {}) => {
  return apiRequest(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
    ...options
  })
}

export const del = (endpoint, options = {}) => {
  return apiRequest(endpoint, { method: 'DELETE', ...options })
}
