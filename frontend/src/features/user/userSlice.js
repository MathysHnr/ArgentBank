import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as userService from '../../services/userService'
import { logout } from '../auth/authSlice'

/**
 * Slice utilisateur.
 * Gère le profil de l'utilisateur connecté (lecture et mise à jour).
 */

/**
 * Thunk de récupération du profil de l'utilisateur connecté.
 * Le token est lu directement dans le store.
 */
export const fetchUserProfile = createAsyncThunk(
  'user/fetchProfile',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { token } = getState().auth
      return await userService.getProfile(token)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

/**
 * Thunk de mise à jour du prénom et du nom de l'utilisateur.
 * @param {{ firstName: string, lastName: string }} names
 */
export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (names, { getState, rejectWithValue }) => {
    try {
      const { token } = getState().auth
      return await userService.updateProfile(token, names)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

const initialState = {
  profile: null,
  status: 'idle',
  error: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.profile = action.payload
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Unable to fetch profile'
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.error = action.payload ?? 'Unable to update profile'
      })
      // À la déconnexion, le profil est purgé du store.
      .addCase(logout, () => initialState)
  },
})

/** Sélecteur : profil de l'utilisateur connecté (ou null). */
export const selectProfile = (state) => state.user.profile

export default userSlice.reducer
