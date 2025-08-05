import { useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import { selectAuthStatus, selectAuthError } from '../redux/slices/authSlice'
import { selectBookingStatus, selectBookingError } from '../redux/slices/bookingSlice'
import { selectFacilityStatus, selectFacilityError } from '../redux/slices/facilitySlice'

interface UseApiOptions {
  onSuccess?: (data: any) => void
  onError?: (error: string) => void
  showLoading?: boolean
}

export const useApi = (slice: 'auth' | 'booking' | 'facility', options: UseApiOptions = {}) => {
  const dispatch = useDispatch()
  const [localLoading, setLocalLoading] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  // Get status and error from Redux store
  const getStatus = () => {
    switch (slice) {
      case 'auth':
        return useSelector(selectAuthStatus)
      case 'booking':
        return useSelector(selectBookingStatus)
      case 'facility':
        return useSelector(selectFacilityStatus)
      default:
        return 'idle'
    }
  }

  const getError = () => {
    switch (slice) {
      case 'auth':
        return useSelector(selectAuthError)
      case 'booking':
        return useSelector(selectBookingError)
      case 'facility':
        return useSelector(selectFacilityError)
      default:
        return null
    }
  }

  const status = getStatus()
  const error = getError()

  const isLoading = options.showLoading ? status === 'loading' || localLoading : localLoading
  const apiError = error || localError

  const executeApiCall = useCallback(async (action: any) => {
    try {
      setLocalLoading(true)
      setLocalError(null)
      
      const result = await dispatch(action).unwrap()
      
      if (options.onSuccess) {
        options.onSuccess(result)
      }
      
      return result
    } catch (error: any) {
      const errorMessage = error?.message || error || 'An error occurred'
      setLocalError(errorMessage)
      
      if (options.onError) {
        options.onError(errorMessage)
      }
      
      throw error
    } finally {
      setLocalLoading(false)
    }
  }, [dispatch, options])

  const clearError = useCallback(() => {
    setLocalError(null)
  }, [])

  return {
    isLoading,
    error: apiError,
    executeApiCall,
    clearError,
    status,
  }
}

// Specific hooks for each slice
export const useAuth = (options?: UseApiOptions) => useApi('auth', options)
export const useBooking = (options?: UseApiOptions) => useApi('booking', options)
export const useFacility = (options?: UseApiOptions) => useApi('facility', options) 