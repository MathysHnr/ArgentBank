import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserProfile, selectProfile } from '../features/user/userSlice'
import EditNameForm from '../components/EditNameForm'
import Account from '../components/Account'

/** Comptes affichés en dur pour la phase 1 (les transactions arrivent en phase 2). */
const ACCOUNTS = [
  {
    title: 'Argent Bank Checking (x8349)',
    amount: '$2,082.79',
    description: 'Available Balance',
  },
  {
    title: 'Argent Bank Savings (x6712)',
    amount: '$10,928.42',
    description: 'Available Balance',
  },
  {
    title: 'Argent Bank Credit Card (x8349)',
    amount: '$184.30',
    description: 'Current Balance',
  },
]

/**
 * Page de profil (protégée) : message de bienvenue, édition du nom
 * et liste des comptes de l'utilisateur.
 * @returns {JSX.Element} La page de profil.
 */
function Profile() {
  const dispatch = useDispatch()
  const profile = useSelector(selectProfile)
  const { status, error } = useSelector((state) => state.user)
  const [isEditing, setIsEditing] = useState(false)

  // Le profil est chargé depuis l'API à l'arrivée sur la page.
  useEffect(() => {
    dispatch(fetchUserProfile())
  }, [dispatch])

  if (status === 'failed') {
    return (
      <main className="main bg-dark not-found">
        <p>Sorry, we could not load your profile.</p>
        <p className="edit-name-error">{error}</p>
      </main>
    )
  }

  return (
    <main className="main bg-dark">
      <div className="header">
        {profile && (
          <>
            <h1>
              Welcome back
              <br />
              {profile.firstName} {profile.lastName}!
            </h1>
            {isEditing ? (
              <EditNameForm onClose={() => setIsEditing(false)} />
            ) : (
              <button className="edit-button" onClick={() => setIsEditing(true)}>
                Edit Name
              </button>
            )}
          </>
        )}
      </div>
      <h2 className="sr-only">Accounts</h2>
      {ACCOUNTS.map((account) => (
        <Account
          key={account.title}
          title={account.title}
          amount={account.amount}
          description={account.description}
        />
      ))}
    </main>
  )
}

export default Profile
