import PropTypes from 'prop-types'

/**
 * Carte d'un compte bancaire (données statiques pour la phase 1).
 * @param {Object} props
 * @param {string} props.title - Intitulé du compte.
 * @param {string} props.amount - Solde affiché.
 * @param {string} props.description - Libellé du solde.
 * @returns {JSX.Element} La carte du compte.
 */
function Account({ title, amount, description }) {
  return (
    <section className="account">
      <div className="account-content-wrapper">
        <h3 className="account-title">{title}</h3>
        <p className="account-amount">{amount}</p>
        <p className="account-amount-description">{description}</p>
      </div>
      <div className="account-content-wrapper cta">
        <button className="transaction-button">View transactions</button>
      </div>
    </section>
  )
}

Account.propTypes = {
  title: PropTypes.string.isRequired,
  amount: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
}

export default Account
