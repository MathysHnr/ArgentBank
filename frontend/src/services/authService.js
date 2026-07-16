import { request } from './apiClient'

/**
 * Service d'authentification : encapsule les appels à l'API
 * relatifs à la connexion de l'utilisateur.
 */

/**
 * Authentifie un utilisateur auprès de l'API.
 * @param {string} email - Adresse e-mail de l'utilisateur.
 * @param {string} password - Mot de passe de l'utilisateur.
 * @returns {Promise<string>} Le JWT délivré par l'API.
 * @throws {Error} Si les identifiants sont invalides.
 */
export async function login(email, password) {
  const body = await request('/user/login', {
    method: 'POST',
    data: { email, password },
  })

  return body.token
}
