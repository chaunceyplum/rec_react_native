// API Configuration
export const API_CONFIG = {
  // Replace with your actual API Gateway base URL after deployment
  BASE_URL: 'https://your-api-gateway-url.execute-api.region.amazonaws.com/Prod',
  
  // Development fallback
  DEV_URL: 'http://localhost:3000',
  
  // Endpoints
  ENDPOINTS: {
    // Authentication
    REGISTER: '/register',
    AUTH: '/auth',
    MANAGE_USER: '/manage',
    
    // Bookings
    CREATE_BOOKING: '/booking_create',
    UPDATE_BOOKING: '/booking_update',
    GET_BOOKINGS: '/get_bookings',
    DELETE_BOOKING: '/delete_booking',
    
    // Facilities
    GET_FACILITIES: '/get_facilities',
    GET_SPORTS: '/get_sports',
  },
  
  // Headers
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
  
  // Timeout
  TIMEOUT: 10000, // 10 seconds
}

// Helper function to get the appropriate API URL
export const getApiUrl = (endpoint: string): string => {
  const isDevelopment = __DEV__
  const baseUrl = isDevelopment ? API_CONFIG.DEV_URL : API_CONFIG.BASE_URL
  return `${baseUrl}${endpoint}`
}

// Helper function to get auth headers
export const getAuthHeaders = (token: string) => ({
  ...API_CONFIG.DEFAULT_HEADERS,
  Authorization: `Bearer ${token}`,
})

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Unauthorized. Please log in again.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  TIMEOUT: 'Request timeout. Please try again.',
  UNKNOWN: 'An unknown error occurred.',
}

// Success messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  REGISTER_SUCCESS: 'Registration successful!',
  BOOKING_CREATED: 'Booking created successfully!',
  BOOKING_UPDATED: 'Booking updated successfully!',
  BOOKING_DELETED: 'Booking deleted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
} 