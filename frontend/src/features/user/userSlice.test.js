import { describe, it, expect } from 'vitest'
import userReducer, { fetchUserProfile, updateUserProfile } from './userSlice'
import { logout } from '../auth/authSlice'

describe('userSlice', () => {
  const initialState = { profile: null, status: 'idle', error: null }
  const profile = { email: 'tony@stark.com', firstName: 'Tony', lastName: 'Stark' }

  it('stocke le profil quand la récupération réussit', () => {
    const state = userReducer(initialState, fetchUserProfile.fulfilled(profile, '', undefined))

    expect(state.status).toBe('succeeded')
    expect(state.profile).toEqual(profile)
  })

  it("expose l'erreur quand la récupération échoue", () => {
    const state = userReducer(
      initialState,
      fetchUserProfile.rejected(null, '', undefined, 'Unable to fetch profile'),
    )

    expect(state.status).toBe('failed')
    expect(state.error).toBe('Unable to fetch profile')
  })

  it('remplace le profil quand la mise à jour réussit', () => {
    const updated = { ...profile, lastName: 'Jarvis' }
    const state = userReducer(
      { ...initialState, profile },
      updateUserProfile.fulfilled(updated, '', { firstName: 'Tony', lastName: 'Jarvis' }),
    )

    expect(state.profile.lastName).toBe('Jarvis')
  })

  it('réinitialise le profil à la déconnexion', () => {
    const state = userReducer({ profile, status: 'succeeded', error: null }, logout())

    expect(state).toEqual(initialState)
  })
})
