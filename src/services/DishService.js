const BASE_URL = 'http://localhost:8081/api'

export const dishService = {

  getAll: async () => {
    const res = await fetch(`${BASE_URL}/dishes`)
    if (!res.ok) throw new Error('Error al obtener los platos')
    return res.json()
  },

  search: async (query) => {
    const res = await fetch(`${BASE_URL}/dishes/search?name=${query}`)
    if (!res.ok) throw new Error('Error al buscar platos')
    return res.json()
  },

  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/dishes/${id}`)
    if (!res.ok) throw new Error('Error al buscar el plato')
    return res.json()
  },
}