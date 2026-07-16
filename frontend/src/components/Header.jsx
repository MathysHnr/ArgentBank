import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, selectIsAuthenticated } from '../features/auth/authSlice'
import { selectProfile } from '../features/user/userSlice'
import logo from '../assets/img/argentBankLogo.png'

/**
 * Barre de navigation principale.
 * Affiche « Sign In » pour un visiteur, ou le prénom de l'utilisateur
 * et « Sign Out » lorsqu'il est connecté.
 * @returns {JSX.Element} Le header de l'application.
 */
function Header() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const profile = useSelector(selectProfile)

  /** Déconnecte l'utilisateur puis le ramène sur la page d'accueil. */
  function handleSignOut() {
    dispatch(logout())
    navigate('/')
  }

  return (
    <nav className="main-nav">
      <Link className="main-nav-logo" to="/">
        <img className="main-nav-logo-image" src={logo} alt="Argent Bank Logo" />
        <h1 className="sr-only">Argent Bank</h1>
      </Link>
      <div>
        {isAuthenticated ? (
          <>
            <Link className="main-nav-item" to="/profile">
              <i className="fa fa-user-circle"></i> {profile?.firstName ?? 'Profile'}
            </Link>
            <button type="button" className="main-nav-item main-nav-button" onClick={handleSignOut}>
              <i className="fa fa-sign-out"></i> Sign Out
            </button>
          </>
        ) : (
          <Link className="main-nav-item" to="/login">
            <i className="fa fa-user-circle"></i> Sign In
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Header
