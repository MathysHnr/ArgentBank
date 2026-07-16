import { Link } from 'react-router-dom'

/**
 * Page 404 affichée pour toute route inconnue.
 * @returns {JSX.Element} La page d'erreur 404.
 */
function NotFound() {
  return (
    <main className="main bg-dark not-found">
      <p className="not-found-code">404</p>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link to="/">Go back to the home page</Link>
    </main>
  )
}

export default NotFound
