import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import userReducer from '../features/user/userSlice'

/**
 * Store Redux de l'application.
 * - `auth` : token JWT et état de la connexion ;
 * - `user` : profil de l'utilisateur connecté.
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
  },
})
