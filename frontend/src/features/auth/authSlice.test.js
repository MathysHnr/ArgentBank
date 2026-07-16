import { describe, it, expect, beforeEach } from 'vitest'
import authReducer, { logout, loginUser } from './authSlice'

describe('authSlice', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
  })

  const initialState = { token: null, status: 'idle', error: null }

  it('passe en chargement quand la connexion démarre', () => {
    const state = authReducer(initialState, loginUser.pending('', {}))

    expect(state.status).toBe('loading')
    expect(state.error).toBeNull()
  })

  it('stocke le token quand la connexion réussit', () => {
    const state = authReducer(initialState, loginUser.fulfilled('jwt-token', '', {}))

    expect(state.status).toBe('succeeded')
    expect(state.token).toBe('jwt-token')
  })

  it("expose le message d'erreur quand la connexion échoue", () => {
    const state = authReducer(
      initialState,
      loginUser.rejected(null, '', {}, 'Error: Password is invalid'),
    )

    expect(state.status).toBe('failed')
    expect(state.error).toBe('Error: Password is invalid')
    expect(state.token).toBeNull()
  })

  it('purge le token et le stockage à la déconnexion', () => {
    localStorage.setItem('argentbank_token', 'jwt-token')
    sessionStorage.setItem('argentbank_token', 'jwt-token')

    const state = authReducer({ ...initialState, token: 'jwt-token' }, logout())

    expect(state.token).toBeNull()
    expect(localStorage.getItem('argentbank_token')).toBeNull()
    expect(sessionStorage.getItem('argentbank_token')).toBeNull()
  })
})
