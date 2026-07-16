import { request } from './apiClient'

/**
 * Service utilisateur : encapsule les appels à l'API
 * relatifs au profil de l'utilisateur connecté.
 */

/**
 * Récupère le profil de l'utilisateur connecté.
 * @param {string} token - JWT de la session en cours.
 * @returns {Promise<Object>} Le profil (id, email, firstName, lastName…).
 */
export function getProfile(token) {
  return request('/user/profile', { method: 'POST', token })
}

/**
 * Met à jour le prénom et le nom de l'utilisateur connecté.
 * @param {string} token - JWT de la session en cours.
 * @param {{ firstName: string, lastName: string }} names - Nouveaux prénom et nom.
 * @returns {Promise<Object>} Le profil mis à jour.
 */
export function updateProfile(token, names) {
  return request('/user/profile', { method: 'PUT', token, data: names })
}
