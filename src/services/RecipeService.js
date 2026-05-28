const BASE_URL = 'http://localhost:8081/api'

export const recipeService = {

  getByDishId: async (dishId) => {
    const response = await fetch(`${BASE_URL}/recipes/dish/${dishId}`)
    if (!response.ok) throw new Error('Recipe not found')
    return response.json()
  }

}