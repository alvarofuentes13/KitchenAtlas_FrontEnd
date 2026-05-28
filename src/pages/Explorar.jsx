import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import DishCard from '../components/DishCard'
import { dishService } from '../services/dishService'
import { favouriteService } from '../services/favouriteService'
import { useAuth } from '../context/AuthContext'

export default function Explorar() {
  const [dishes, setDishes] = useState([])
  const [savedIds, setSavedIds] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const {user} = useAuth()

  // Carga inicial: platos y favoritos en paralelo
  useEffect(() => {
    if (user) {
      Promise.all([dishService.getAll(), favouriteService.getAll()])
        .then(([dishData, favData]) => {
          setDishes(dishData)
          setSavedIds(favData.map(d => d.id))
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false))
    } else {
      dishService.getAll()
        .then(data => setDishes(data))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false))
    }
  }, [])

  // Barra de búsqueda
  useEffect(() => {
    if (search.trim() === '') {
      dishService.getAll()
        .then(data => setDishes(data))
        .catch(err => setError(err.message))
      return
    }

    const timer = setTimeout(() => {
      dishService.search(search)
        .then(data => setDishes(data))
        .catch(err => setError(err.message))
    }, 400)

    return () => clearTimeout(timer)
  }, [search])

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <div className="max-w-6xl mx-auto px-8 py-10">

        <div className="mb-8">
          <h1 className="text-3xl font-serif italic text-stone-900 mb-1">Explorar</h1>
          <p className="text-stone-400 text-sm">Discover recipes from around the world</p>
        </div>

        <div className="relative mb-8 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Search country, city or dish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-stone-200 rounded-full text-sm text-stone-700 placeholder-stone-300 outline-none focus:border-stone-400 transition-colors"
          />
        </div>

        {loading && <p className="text-stone-400 text-sm text-center mt-16">Loading dishes...</p>}
        {error && <p className="text-red-400 text-sm text-center mt-16">{error}</p>}

        {!loading && !error && dishes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes.map(dish => (
              <DishCard
                key={dish.id}
                dish={dish}
                saved={savedIds.includes(dish.id)}
              />
            ))}
          </div>
        )}

        {!loading && !error && dishes.length === 0 && (
          <p className="text-stone-400 text-sm text-center mt-16">
            No dishes found for "{search}"
          </p>
        )}

      </div>
    </div>
  )
}