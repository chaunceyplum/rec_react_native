import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../store'
import axios from 'axios'

import { getApiUrl, getAuthHeaders, API_CONFIG } from '../../config/api'

// Types
interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  dateOfBirth: string
  emergencyContactName?: string
  emergencyContactPhone?: string
}

interface AuthState {
  user: User | null
  token: string | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  isAuthenticated: boolean
}

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  status: 'idle',
  error: null,
  isAuthenticated: false,
}

// Async thunks
export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData: {
    firstName: string
    lastName: string
    email: string
    password: string
    phoneNumber: string
    dateOfBirth: string
    emergencyContactName?: string
    emergencyContactPhone?: string
  }, thunkAPI) => {
    try {
      const response = await axios.post(getApiUrl(API_CONFIG.ENDPOINTS.REGISTER), userData, {
        headers: API_CONFIG.DEFAULT_HEADERS,
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Registration failed')
    }
  }
)

export const authenticateUser = createAsyncThunk(
  'auth/login',
  async (credentials: { email: string; password: string }, thunkAPI) => {
    try {
      const response = await axios.post(getApiUrl(API_CONFIG.ENDPOINTS.AUTH), credentials, {
        headers: API_CONFIG.DEFAULT_HEADERS,
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Authentication failed')
    }
  }
)

export const getUserProfile = createAsyncThunk(
  'auth/getUserProfile',
  async (userId: string, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.get(getApiUrl(`${API_CONFIG.ENDPOINTS.MANAGE_USER}/${userId}`), {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch user profile')
    }
  }
)

export const updateUserProfile = createAsyncThunk(
  'auth/updateUserProfile',
  async (userData: {
    userId: string
    firstName?: string
    lastName?: string
    phoneNumber?: string
    emergencyContactName?: string
    emergencyContactPhone?: string
  }, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.post(getApiUrl(`${API_CONFIG.ENDPOINTS.MANAGE_USER}/${userData.userId}`), userData, {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to update user profile')
    }
  }
)

// Auth slice
export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.status = 'idle'
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload
      state.isAuthenticated = true
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      // Login
      .addCase(authenticateUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(authenticateUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
      })
      .addCase(authenticateUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      // Get User Profile
      .addCase(getUserProfile.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(getUserProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
      })
      .addCase(getUserProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      // Update User Profile
      .addCase(updateUserProfile.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
  },
})

// Export actions
export const { logout, clearError, setToken } = authSlice.actions

// Selectors
export const selectUser = (state: RootState) => state.auth.user
export const selectToken = (state: RootState) => state.auth.token
export const selectAuthStatus = (state: RootState) => state.auth.status
export const selectAuthError = (state: RootState) => state.auth.error
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated

export default authSlice.reducer
