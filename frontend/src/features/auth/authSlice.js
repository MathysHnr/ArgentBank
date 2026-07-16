import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authService from '../../services/authService'

/**
 * Slice d'authentification.
 * Gère le JWT de session, l'état de la connexion et sa persistance
 * (localStorage si « Remember me » est coché, sessionStorage sinon).
 */

const TOKEN_STORAGE_KEY = 'argentbank_token'

/**
 * Restaure le token depuis le stockage du navigateur au démarrage.
 * @returns {string|null} Le token persisté, ou null.
 */
function getStoredToken() {
  return (
    localStorage.getItem(TOKEN_STORAGE_KEY) ?? sessionStorage.getItem(TOKEN_STORAGE_KEY)
  )
}

/**
 * Persiste le token dans le stockage adapté au choix « Remember me ».
 * @param {string} token - JWT à persister.
 * @param {boolean} rememberMe - Vrai pour survivre à la fermeture du navigateur.
 */
function storeToken(token, rememberMe) {
  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem(TOKEN_STORAGE_KEY, token)
}

/** Supprime le token de tous les stockages. */
function clearStoredToken() {
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  sessionStorage.removeItem(TOKEN_STORAGE_KEY)
}

/**
 * Thunk de connexion : appelle l'API, persiste le token puis le retourne.
 * @param {{ email: string, password: string, rememberMe: boolean }} credentials
 */
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password, rememberMe }, { rejectWithValue }) => {
    try {
      const token = await authService.login(email, password)
      storeToken(token, rememberMe)
      return token
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

const initialState = {
  token: getStoredToken(),
  status: 'idle',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /** Déconnecte l'utilisateur : purge le token du state et du stockage. */
    logout(state) {
      clearStoredToken()
      state.token = null
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.token = action.payload
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Login failed'
      })
  },
})

export const { logout } = authSlice.actions

/** Sélecteur : l'utilisateur est-il authentifié ? */
export const selectIsAuthenticated = (state) => Boolean(state.auth.token)

export default authSlice.reducer
