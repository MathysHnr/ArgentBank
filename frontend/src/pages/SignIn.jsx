import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, selectIsAuthenticated } from '../features/auth/authSlice'

/**
 * Page de connexion.
 * Soumet les identifiants à l'API via Redux ; en cas de succès,
 * redirige vers la page de profil. « Remember me » fait persister
 * la session après fermeture du navigateur.
 * @returns {JSX.Element} La page de connexion.
 */
function SignIn() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const { status, error } = useSelector((state) => state.auth)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  // Un utilisateur déjà connecté n'a rien à faire sur cette page.
  if (isAuthenticated && status !== 'loading') {
    return <Navigate to="/profile" replace />
  }

  /**
   * Soumet le formulaire de connexion.
   * @param {import('react').FormEvent} event
   */
  async function handleSubmit(event) {
    event.preventDefault()

    const action = await dispatch(loginUser({ email, password, rememberMe }))

    if (loginUser.fulfilled.match(action)) {
      navigate('/profile')
    }
  }

  return (
    <main className="main bg-dark">
      <section className="sign-in-content">
        <i className="fa fa-user-circle sign-in-icon"></i>
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-wrapper">
            <label htmlFor="email">Username</label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="input-wrapper">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <div className="input-remember">
            <input
              type="checkbox"
              id="remember-me"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <label htmlFor="remember-me">Remember me</label>
          </div>
          <button type="submit" className="sign-in-button" disabled={status === 'loading'}>
            {status === 'loading' ? 'Signing In…' : 'Sign In'}
          </button>
          {error && <p className="sign-in-error">{error}</p>}
        </form>
      </section>
    </main>
  )
}

export default SignIn
