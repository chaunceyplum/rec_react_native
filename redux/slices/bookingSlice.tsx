import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../store'
import axios from 'axios'

import { getApiUrl, getAuthHeaders, API_CONFIG } from '../../config/api'

// Types
interface Booking {
  id: string
  userId: string
  facilityId: string
  facilityName: string
  date: string
  timeSlot: string
  status: 'confirmed' | 'pending' | 'cancelled'
  createdAt: string
  updatedAt: string
}

interface BookingState {
  bookings: Booking[]
  currentBooking: Booking | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

// Initial state
const initialState: BookingState = {
  bookings: [],
  currentBooking: null,
  status: 'idle',
  error: null,
}

// Async thunks
export const createBooking = createAsyncThunk(
  'booking/create',
  async (bookingData: {
    userId: string
    facilityId: string
    facilityName: string
    date: string
    timeSlot: string
  }, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.post(getApiUrl(API_CONFIG.ENDPOINTS.CREATE_BOOKING), bookingData, {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to create booking')
    }
  }
)

export const updateBooking = createAsyncThunk(
  'booking/update',
  async (bookingData: {
    bookingId: string
    userId: string
    facilityId?: string
    facilityName?: string
    date?: string
    timeSlot?: string
    status?: 'confirmed' | 'pending' | 'cancelled'
  }, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.post(getApiUrl(API_CONFIG.ENDPOINTS.UPDATE_BOOKING), bookingData, {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to update booking')
    }
  }
)

export const getBookings = createAsyncThunk(
  'booking/getBookings',
  async (userId: string, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.get(getApiUrl(`${API_CONFIG.ENDPOINTS.GET_BOOKINGS}?userId=${userId}`), {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch bookings')
    }
  }
)

export const deleteBooking = createAsyncThunk(
  'booking/delete',
  async (bookingId: string, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.delete(getApiUrl(`${API_CONFIG.ENDPOINTS.DELETE_BOOKING}?bookingId=${bookingId}`), {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return { bookingId, ...response.data }
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to delete booking')
    }
  }
)

// Booking slice
export const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setCurrentBooking: (state, action: PayloadAction<Booking | null>) => {
      state.currentBooking = action.payload
    },
    clearBookings: (state) => {
      state.bookings = []
      state.currentBooking = null
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Booking
      .addCase(createBooking.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.bookings.push(action.payload)
        state.currentBooking = action.payload
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      // Update Booking
      .addCase(updateBooking.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(updateBooking.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const index = state.bookings.findIndex(booking => booking.id === action.payload.id)
        if (index !== -1) {
          state.bookings[index] = action.payload
        }
        if (state.currentBooking?.id === action.payload.id) {
          state.currentBooking = action.payload
        }
      })
      .addCase(updateBooking.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      // Get Bookings
      .addCase(getBookings.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(getBookings.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.bookings = action.payload
      })
      .addCase(getBookings.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      // Delete Booking
      .addCase(deleteBooking.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(deleteBooking.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.bookings = state.bookings.filter(booking => booking.id !== action.payload.bookingId)
        if (state.currentBooking?.id === action.payload.bookingId) {
          state.currentBooking = null
        }
      })
      .addCase(deleteBooking.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
  },
})

// Export actions
export const { clearError, setCurrentBooking, clearBookings } = bookingSlice.actions

// Selectors
export const selectBookings = (state: RootState) => state.booking.bookings
export const selectCurrentBooking = (state: RootState) => state.booking.currentBooking
export const selectBookingStatus = (state: RootState) => state.booking.status
export const selectBookingError = (state: RootState) => state.booking.error
export const selectUpcomingBookings = (state: RootState) => {
  const today = new Date().toISOString().split('T')[0]
  return state.booking.bookings.filter(booking => booking.date >= today)
}
export const selectPastBookings = (state: RootState) => {
  const today = new Date().toISOString().split('T')[0]
  return state.booking.bookings.filter(booking => booking.date < today)
}

export default bookingSlice.reducer 