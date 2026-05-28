import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Clock, ChefHat } from 'lucide-react'
import { dishService } from '../services/dishService'
import { recipeService } from '../services/recipeService'

export default function DishDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [dish, setDish] = useState(null)
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([dishService.getById(id), recipeService.getByDishId(id)])
      .then(([dishData, recipeData]) => {
        setDish(dishData)
        setRecipe(recipeData)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="text-stone-400 text-sm text-center mt-16">Cargando...</p>
  if (error) return <p className="text-red-400 text-sm text-center mt-16">{error}</p>

  return (
    <div className="min-h-screen bg-[#faf8f5]">

      {/* Hero */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={dish.image_url}
          alt={dish.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm p-2 rounded-full text-white hover:bg-white/30 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="absolute bottom-6 left-8">
          <p className="text-white/70 text-xs mb-1">{dish.location}</p>
          <h1 className="text-white text-3xl font-serif italic">{dish.name}</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-8 py-10">

        {/* Info */}
        <div className="flex gap-6 mb-8">
          <div className="flex items-center gap-2 text-stone-500 text-sm">
            <Clock size={16} className="text-[#c0392b]" />
            <span>{recipe.prep_time} min</span>
          </div>
          <div className="flex items-center gap-2 text-stone-500 text-sm">
            <ChefHat size={16} className="text-[#c0392b]" />
            <span>{recipe.name}</span>
          </div>
        </div>

        {/* Descripción */}
        <p className="text-stone-500 text-sm leading-relaxed mb-10">
          {dish.description}
        </p>

        {/* Ingredientes */}
        <div className="mb-10">
          <h2 className="font-serif italic text-xl text-stone-900 mb-4">Ingredientes</h2>
          <div className="bg-white rounded-2xl p-6 border border-stone-100">
            {recipe.ingredients.map((ing, i) => (
              <div
                key={i}
                className="flex justify-between items-center py-2.5 border-b border-stone-50 last:border-0"
              >
                <span className="text-stone-700 text-sm">{ing.name}</span>
                <span className="text-stone-400 text-sm">{ing.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pasos */}
        <div>
          <h2 className="font-serif italic text-xl text-stone-900 mb-4">Preparación</h2>
          <div className="flex flex-col gap-4">
            {recipe.steps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-[#c0392b] font-serif italic text-2xl w-8 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-stone-600 text-sm leading-relaxed pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}