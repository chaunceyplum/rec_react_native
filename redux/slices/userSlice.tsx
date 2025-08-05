// features/user/userSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../store'
import axios from 'axios'

// Replace with your actual API Gateway endpoint for Lambda
const LOGIN_API_URL = 'http://localhost:3000/register'

// For demo purposes, we'll simulate a successful login
const simulateLogin = (credentials: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...credentials,
        id: Math.random().toString(36).substr(2, 9),
        token: 'demo-token-' + Math.random().toString(36).substr(2, 9)
      })
    }, 1000)
  })
}

// Define the user type
interface UserState {
  user: any
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

// Initial state
const initialState: UserState = {
  user: {},
  status: 'idle',
  error: null,
}

// 👇 Async login thunk (calls your Lambda function)
export const login = createAsyncThunk(
  'user/login',
  async (
    credentials: {
      firstName: string
      lastName: string
      phoneNumber: string
      dateOfBirth: string
      email: string
      password: string
      emergencyContactName?: string
      emergencyContactPhone?: string
    },
    thunkAPI
  ) => {
    try {
      // For demo purposes, use simulated login
      const userData = await simulateLogin(credentials)
      return userData
      
      // Uncomment below for real API integration
      // const response = await axios.post(LOGIN_API_URL, credentials)
      // return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Login failed')
    }
  }
)

// 👇 userSlice
export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = {}
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<any>) => {
        state.user = action.payload
        state.status = 'succeeded'
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
  },
})

// Export actions
export const { logout } = userSlice.actions

// Selectors
// Correct selectors
export const selectUser = (state: RootState) => state.user.user
export const selectAuthStatus = (state: RootState) => state.user.status
export const selectAuthError = (state: RootState) => state.user.error

export default userSlice.reducer
