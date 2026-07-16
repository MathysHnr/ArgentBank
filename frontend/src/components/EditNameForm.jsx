import { useState } from 'react'
import PropTypes from 'prop-types'
import { useDispatch, useSelector } from 'react-redux'
import { updateUserProfile, selectProfile } from '../features/user/userSlice'

/**
 * Formulaire d'édition du prénom et du nom de l'utilisateur.
 * La sauvegarde est persistée en base via l'API (PUT /user/profile).
 * @param {Object} props
 * @param {Function} props.onClose - Ferme le formulaire (annulation ou succès).
 * @returns {JSX.Element} Le formulaire d'édition.
 */
function EditNameForm({ onClose }) {
  const dispatch = useDispatch()
  const profile = useSelector(selectProfile)

  const [firstName, setFirstName] = useState(profile?.firstName ?? '')
  const [lastName, setLastName] = useState(profile?.lastName ?? '')
  const [error, setError] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  /**
   * Soumet les nouveaux prénom et nom à l'API.
   * @param {import('react').FormEvent} event
   */
  async function handleSubmit(event) {
    event.preventDefault()

    if (!firstName.trim() || !lastName.trim()) {
      setError('First name and last name cannot be empty.')
      return
    }

    setIsSaving(true)
    setError(null)

    const action = await dispatch(
      updateUserProfile({ firstName: firstName.trim(), lastName: lastName.trim() }),
    )

    setIsSaving(false)

    if (updateUserProfile.fulfilled.match(action)) {
      onClose()
    } else {
      setError(action.payload ?? 'Unable to save your changes.')
    }
  }

  return (
    <form className="edit-name-form" onSubmit={handleSubmit}>
      <div className="edit-name-inputs">
        <label className="sr-only" htmlFor="first-name">
          First name
        </label>
        <input
          id="first-name"
          type="text"
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
          placeholder="First name"
        />
        <label className="sr-only" htmlFor="last-name">
          Last name
        </label>
        <input
          id="last-name"
          type="text"
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
          placeholder="Last name"
        />
      </div>
      <div className="edit-name-buttons">
        <button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" className="edit-name-cancel" onClick={onClose}>
          Cancel
        </button>
      </div>
      {error && <p className="edit-name-error">{error}</p>}
    </form>
  )
}

EditNameForm.propTypes = {
  onClose: PropTypes.func.isRequired,
}

export default EditNameForm
