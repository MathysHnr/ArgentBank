import PropTypes from 'prop-types'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../features/auth/authSlice'

/**
 * Garde de route : n'affiche son contenu qu'à un utilisateur authentifié,
 * sinon redirige vers la page de connexion.
 * @param {Object} props
 * @param {JSX.Element} props.children - Page à protéger.
 * @returns {JSX.Element} La page protégée ou une redirection.
 */
function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
}

export default ProtectedRoute
