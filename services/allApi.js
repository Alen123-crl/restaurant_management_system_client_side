import { get, post, put, del } from './commonApi'
import { ENDPOINTS } from './serverURL'

// Menu API calls
export const menuApi = {
  // Get all menu items grouped by category
  getAllMenu: () => get(ENDPOINTS.MENU),
  
  // Get all categories
  getCategories: () => get(ENDPOINTS.CATEGORIES),
  
  // Get items by category
  getItemsByCategory: (categoryId) => get(`${ENDPOINTS.ITEMS}?category=${categoryId}`),
  
  // Get single menu item
  getMenuItem: (id) => get(`${ENDPOINTS.ITEMS}/${id}`)
}

// Booking API calls
export const bookingApi = {
  getAvailableSlots: (date, guests) => get(`/slots?date=${date}&guests=${guests}`),
  createReservation: (data) => post('/reservations', data),
  getReservations: (date, slot) => {
    let url = '/getreservations';
    const params = [];
    if (date) params.push(`date=${date}`);
    if (slot) params.push(`slot=${slot}`);
    if (params.length > 0) url += `?${params.join('&')}`;
    return get(url);
  },
  getConfig: () => get('/config')
}

// Contact API calls
export const contactApi = {
  sendMessage: (data) => post('/contact', data),
  getOpeningHours: () => get('/opening-hours')
}

// Blog API calls
export const blogApi = {
  getAllBlogs: () => get('/blogs'),
  getBlog: (id) => get(`/view/${id}`)
}
