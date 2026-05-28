const BASE_URL = 'http://localhost:8081/api'

const getToken = () => localStorage.getItem('token')
const getUserId = () => JSON.parse(localStorage.getItem('user'))?.id

export const favouriteService = {

  getAll: async () => {
    const userId = getUserId()
    if (!userId) throw new Error('No se ha iniciado sesión')
    const res = await fetch(`${BASE_URL}/users/${userId}/favourites`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    })
    if (!res.ok) throw new Error('Error fetching favourites')
    return res.json()
  },

  save: async (dishId) => {
    const userId = getUserId()
    if (!userId) throw new Error('No se ha iniciado sesión')
    const res = await fetch(`${BASE_URL}/users/${userId}/favourites/${dishId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${getToken()}` }
    })
    if (!res.ok) throw new Error('Error saving favourite')
  },

  delete: async (dishId) => {
    const userId = getUserId()
    if (!userId) throw new Error('No se ha iniciado sesión')
    const res = await fetch(`${BASE_URL}/users/${userId}/favourites/${dishId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${getToken()}` }
    })
    if (!res.ok) throw new Error('Error deleting favourite')
  }
}