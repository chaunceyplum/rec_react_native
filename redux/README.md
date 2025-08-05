# Redux Implementation with AWS Lambda Integration

This document describes the Redux implementation for the Hudson Recreational Center app, including all API integrations with AWS Lambda functions.

## Architecture Overview

The app uses Redux Toolkit with async thunks to manage state and API calls. The implementation is organized into three main slices:

1. **Auth Slice** - User authentication and profile management
2. **Booking Slice** - Facility reservations and booking management
3. **Facility Slice** - Facility and sports data management

## Redux Store Structure

```typescript
{
  auth: {
    user: User | null
    token: string | null
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error: string | null
    isAuthenticated: boolean
  },
  booking: {
    bookings: Booking[]
    currentBooking: Booking | null
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error: string | null
  },
  facility: {
    facilities: Facility[]
    sports: Sport[]
    selectedFacility: Facility | null
    selectedSport: Sport | null
    status: 'idle' | 'loading' | 'succeeded' | 'failed'
    error: string | null
  }
}
```

## API Integration

### Configuration

The API configuration is centralized in `config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api-gateway-url.execute-api.region.amazonaws.com/Prod',
  DEV_URL: 'http://localhost:3000',
  ENDPOINTS: {
    REGISTER: '/register',
    AUTH: '/auth',
    MANAGE_USER: '/manage',
    CREATE_BOOKING: '/booking_create',
    UPDATE_BOOKING: '/booking_update',
    GET_BOOKINGS: '/get_bookings',
    DELETE_BOOKING: '/delete_booking',
    GET_FACILITIES: '/get_facilities',
    GET_SPORTS: '/get_sports',
  }
}
```

### AWS Lambda Endpoints

Based on your CloudFormation template, the following endpoints are integrated:

#### Authentication
- `POST /register` - User registration
- `POST /auth` - User authentication
- `GET /manage/{user_id}` - Get user profile
- `POST /manage/{user_id}` - Update user profile

#### Bookings
- `POST /booking_create` - Create new booking
- `POST /booking_update` - Update existing booking
- `GET /get_bookings` - Get user bookings
- `DELETE /delete_booking` - Delete booking

#### Facilities
- `GET /get_facilities` - Get available facilities
- `GET /get_sports` - Get available sports

## Usage Examples

### Authentication

```typescript
import { useDispatch } from 'react-redux'
import { authenticateUser, registerUser } from '../redux/slices/authSlice'

// Login
const handleLogin = () => {
  dispatch(authenticateUser({ email, password }))
}

// Register
const handleRegister = () => {
  dispatch(registerUser({
    firstName,
    lastName,
    email,
    password,
    phoneNumber,
    dateOfBirth,
    emergencyContactName,
    emergencyContactPhone
  }))
}
```

### Bookings

```typescript
import { useDispatch } from 'react-redux'
import { createBooking, getBookings, deleteBooking } from '../redux/slices/bookingSlice'

// Create booking
const handleCreateBooking = () => {
  dispatch(createBooking({
    userId: user.id,
    facilityId: 'basketball-court-1',
    facilityName: 'Basketball Court #1',
    date: '2024-01-15',
    timeSlot: '10:00 AM - 11:00 AM'
  }))
}

// Get user bookings
const handleGetBookings = () => {
  dispatch(getBookings(user.id))
}

// Delete booking
const handleDeleteBooking = (bookingId: string) => {
  dispatch(deleteBooking(bookingId))
}
```

### Facilities

```typescript
import { useDispatch } from 'react-redux'
import { getFacilities, getSports } from '../redux/slices/facilitySlice'

// Get facilities
const handleGetFacilities = () => {
  dispatch(getFacilities())
}

// Get sports
const handleGetSports = () => {
  dispatch(getSports())
}
```

## Custom Hooks

The app provides custom hooks for easier API management:

```typescript
import { useAuth, useBooking, useFacility } from '../hooks/useApi'

// Auth hook
const { isLoading, error, executeApiCall } = useAuth({
  onSuccess: (data) => console.log('Login successful', data),
  onError: (error) => console.error('Login failed', error)
})

// Booking hook
const { isLoading, error, executeApiCall } = useBooking({
  onSuccess: (data) => console.log('Booking created', data),
  onError: (error) => console.error('Booking failed', error)
})

// Facility hook
const { isLoading, error, executeApiCall } = useFacility({
  onSuccess: (data) => console.log('Facilities loaded', data),
  onError: (error) => console.error('Failed to load facilities', error)
})
```

## Selectors

### Auth Selectors
```typescript
import { 
  selectUser, 
  selectToken, 
  selectAuthStatus, 
  selectAuthError, 
  selectIsAuthenticated 
} from '../redux/slices/authSlice'

const user = useSelector(selectUser)
const isAuthenticated = useSelector(selectIsAuthenticated)
```

### Booking Selectors
```typescript
import { 
  selectBookings, 
  selectCurrentBooking, 
  selectUpcomingBookings, 
  selectPastBookings 
} from '../redux/slices/bookingSlice'

const bookings = useSelector(selectBookings)
const upcomingBookings = useSelector(selectUpcomingBookings)
```

### Facility Selectors
```typescript
import { 
  selectFacilities, 
  selectSports, 
  selectAvailableFacilities,
  selectFacilitiesByType 
} from '../redux/slices/facilitySlice'

const facilities = useSelector(selectFacilities)
const basketballCourts = useSelector(state => selectFacilitiesByType(state, 'basketball'))
```

## Error Handling

The implementation includes comprehensive error handling:

```typescript
// Error messages are centralized
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Unauthorized. Please log in again.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'Resource not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  TIMEOUT: 'Request timeout. Please try again.',
  UNKNOWN: 'An unknown error occurred.',
}
```

## Authentication Flow

1. **Registration**: User fills out registration form → `registerUser` thunk → AWS Lambda `/register`
2. **Login**: User enters credentials → `authenticateUser` thunk → AWS Lambda `/auth`
3. **Token Management**: JWT token stored in Redux state and used for authenticated requests
4. **Profile Management**: User profile data fetched and updated via `/manage` endpoints

## Booking Flow

1. **Facility Selection**: User selects facility type and specific facility
2. **Date/Time Selection**: User picks date and time slot
3. **Booking Creation**: `createBooking` thunk → AWS Lambda `/booking_create`
4. **Booking Management**: Users can view, update, and delete bookings

## Development vs Production

The API configuration automatically switches between development and production URLs:

```typescript
export const getApiUrl = (endpoint: string): string => {
  const isDevelopment = __DEV__
  const baseUrl = isDevelopment ? API_CONFIG.DEV_URL : API_CONFIG.BASE_URL
  return `${baseUrl}${endpoint}`
}
```

## Setup Instructions

1. **Update API Configuration**: Replace the placeholder URL in `config/api.ts` with your actual API Gateway URL
2. **Deploy AWS Lambda**: Ensure all Lambda functions are deployed and accessible
3. **Test Endpoints**: Verify all endpoints are working correctly
4. **Update Environment**: Set appropriate environment variables for production

## Testing

The Redux implementation can be tested using:

```typescript
// Mock API responses
jest.mock('axios')
const mockAxios = axios as jest.Mocked<typeof axios>

// Test thunk
test('should handle successful login', async () => {
  const mockResponse = { data: { user: mockUser, token: 'mock-token' } }
  mockAxios.post.mockResolvedValue(mockResponse)
  
  const store = configureStore({
    reducer: { auth: authReducer }
  })
  
  await store.dispatch(authenticateUser({ email: 'test@example.com', password: 'password' }))
  
  const state = store.getState()
  expect(state.auth.isAuthenticated).toBe(true)
  expect(state.auth.user).toEqual(mockUser)
})
```

## Best Practices

1. **Error Handling**: Always handle API errors gracefully
2. **Loading States**: Show loading indicators during API calls
3. **Token Management**: Properly manage JWT tokens and refresh when needed
4. **Data Validation**: Validate data before sending to API
5. **Caching**: Consider caching frequently accessed data
6. **Offline Support**: Handle offline scenarios gracefully

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure AWS API Gateway has proper CORS configuration
2. **Authentication Errors**: Check JWT token format and expiration
3. **Network Timeouts**: Adjust timeout values in API configuration
4. **State Persistence**: Consider using Redux Persist for offline support

### Debug Tips

1. Use Redux DevTools for state inspection
2. Check network tab for API request/response details
3. Monitor AWS CloudWatch logs for Lambda function errors
4. Verify API Gateway endpoint URLs and configurations 