import PropTypes from 'prop-types'

/**
 * Bloc « feature » de la page d'accueil (icône, titre, description).
 * @param {Object} props
 * @param {string} props.icon - Chemin de l'icône.
 * @param {string} props.title - Titre de la feature.
 * @param {string} props.description - Texte descriptif.
 * @returns {JSX.Element} Un bloc feature.
 */
function Feature({ icon, title, description }) {
  return (
    <div className="feature-item">
      <img src={icon} alt={`${title} icon`} className="feature-icon" />
      <h3 className="feature-item-title">{title}</h3>
      <p>{description}</p>
    </div>
  )
}

Feature.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
}

export default Feature
