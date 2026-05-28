import { useState, useEffect } from 'react'
import { favouriteService } from '../services/favouriteService'
import { dishService } from '../services/dishService'
import DishCard from '../components/DishCard'

export default function Guardados() {
    const [dishes, setDishes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        favouriteService.getAll()
            .then(data => setDishes(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    const handleUnsave = (dishId) => {
        setDishes(prev => prev.filter(d => d.id !== dishId))
    }

    return (
        <div className="min-h-screen bg-[#faf8f5]">
            <div className="max-w-6xl mx-auto px-8 py-10">

                <div className="mb-8">
                    <h1 className="text-3xl font-serif italic text-stone-900 mb-1">Guardados</h1>
                    <p className="text-stone-400 text-sm">Tus platos favoritos de todo el mundo</p>
                </div>

                {loading && (
                    <p className="text-stone-400 text-sm text-center mt-16">Cargando guardados...</p>
                )}

                {error && (
                    <p className="text-red-400 text-sm text-center mt-16">{error}</p>
                )}

                {!loading && !error && dishes.length === 0 && (
                    <p className="text-stone-400 text-sm text-center mt-16">
                        Todavía no tienes ningún plato guardado.
                    </p>
                )}

                {!loading && !error && dishes.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dishes.map(dish => (
                            <DishCard
                                key={dish.id}
                                dish={dish}
                                saved={true}
                                onUnsave={handleUnsave}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
    )
}