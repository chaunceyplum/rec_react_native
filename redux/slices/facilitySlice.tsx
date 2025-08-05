import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../store'
import axios from 'axios'

import { getApiUrl, getAuthHeaders, API_CONFIG } from '../../config/api'

// Types
interface Facility {
  id: string
  name: string
  type: string
  description?: string
  location?: string
  capacity?: number
  available: boolean
  imageUrl?: string
  amenities?: string[]
}

interface Sport {
  id: string
  name: string
  description?: string
  facilities: string[] // facility IDs
  imageUrl?: string
  rules?: string[]
}

interface FacilityState {
  facilities: Facility[]
  sports: Sport[]
  selectedFacility: Facility | null
  selectedSport: Sport | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

// Initial state
const initialState: FacilityState = {
  facilities: [],
  sports: [],
  selectedFacility: null,
  selectedSport: null,
  status: 'idle',
  error: null,
}

// Async thunks
export const getFacilities = createAsyncThunk(
  'facility/getFacilities',
  async (_, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.get(getApiUrl(API_CONFIG.ENDPOINTS.GET_FACILITIES), {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch facilities')
    }
  }
)

export const getSports = createAsyncThunk(
  'facility/getSports',
  async (_, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const token = state.auth.token
      
      const response = await axios.get(getApiUrl(API_CONFIG.ENDPOINTS.GET_SPORTS), {
        headers: getAuthHeaders(token),
        timeout: API_CONFIG.TIMEOUT,
      })
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Failed to fetch sports')
    }
  }
)

// Facility slice
export const facilitySlice = createSlice({
  name: 'facility',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    setSelectedFacility: (state, action: PayloadAction<Facility | null>) => {
      state.selectedFacility = action.payload
    },
    setSelectedSport: (state, action: PayloadAction<Sport | null>) => {
      state.selectedSport = action.payload
    },
    updateFacilityAvailability: (state, action: PayloadAction<{ facilityId: string; available: boolean }>) => {
      const facility = state.facilities.find(f => f.id === action.payload.facilityId)
      if (facility) {
        facility.available = action.payload.available
      }
    },
    clearFacilities: (state) => {
      state.facilities = []
      state.sports = []
      state.selectedFacility = null
      state.selectedSport = null
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Facilities
      .addCase(getFacilities.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(getFacilities.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.facilities = action.payload
      })
      .addCase(getFacilities.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
      // Get Sports
      .addCase(getSports.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(getSports.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.sports = action.payload
      })
      .addCase(getSports.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload as string
      })
  },
})

// Export actions
export const { 
  clearError, 
  setSelectedFacility, 
  setSelectedSport, 
  updateFacilityAvailability, 
  clearFacilities 
} = facilitySlice.actions

// Selectors
export const selectFacilities = (state: RootState) => state.facility.facilities
export const selectSports = (state: RootState) => state.facility.sports
export const selectSelectedFacility = (state: RootState) => state.facility.selectedFacility
export const selectSelectedSport = (state: RootState) => state.facility.selectedSport
export const selectFacilityStatus = (state: RootState) => state.facility.status
export const selectFacilityError = (state: RootState) => state.facility.error

// Derived selectors
export const selectAvailableFacilities = (state: RootState) => 
  state.facility.facilities.filter(facility => facility.available)

export const selectFacilitiesByType = (state: RootState, type: string) => 
  state.facility.facilities.filter(facility => facility.type === type)

export const selectSportsByFacility = (state: RootState, facilityId: string) => 
  state.facility.sports.filter(sport => sport.facilities.includes(facilityId))

export const selectFacilitiesBySport = (state: RootState, sportId: string) => {
  const sport = state.facility.sports.find(s => s.id === sportId)
  if (!sport) return []
  return state.facility.facilities.filter(facility => sport.facilities.includes(facility.id))
}

export default facilitySlice.reducer 