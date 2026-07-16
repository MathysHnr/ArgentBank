/**
 * Client HTTP minimal de l'application.
 * Toutes les requêtes vers l'API Argent Bank passent par ici :
 * les composants React ne font jamais d'appel réseau directement.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api/v1'

/**
 * Effectue une requête HTTP vers l'API et retourne le contenu de `body`.
 * @param {string} endpoint - Chemin de la ressource (ex. `/user/login`).
 * @param {Object} [options] - Options de la requête.
 * @param {string} [options.method] - Méthode HTTP (GET, POST, PUT…).
 * @param {Object} [options.data] - Corps de la requête (sérialisé en JSON).
 * @param {string} [options.token] - JWT à joindre en en-tête Authorization.
 * @returns {Promise<Object>} Le `body` de la réponse de l'API.
 * @throws {Error} Si la requête échoue ou si l'API répond en erreur.
 */
export async function request(endpoint, { method = 'GET', data, token } = {}) {
  const headers = { 'Content-Type': 'application/json' }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: data !== undefined ? JSON.stringify(data) : undefined,
    })
  } catch {
    // Erreur réseau : l'API n'est pas démarrée ou est injoignable.
    throw new Error(
      `The Argent Bank server is unreachable (${API_BASE_URL}). ` +
        'Please make sure the API is running, then try again.',
    )
  }

  const payload = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(payload?.message ?? `Request failed with status ${response.status}`)
  }

  return payload.body
}
