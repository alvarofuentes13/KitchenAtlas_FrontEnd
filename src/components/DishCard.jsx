import { Bookmark, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { favouriteService } from '../services/favouriteService'
import { useAuth } from '../context/AuthContext'

export default function DishCard({ dish, saved = false, onUnsave }) {
  const {user} = useAuth()
  const navigate = useNavigate()
  const [isSaved, setIsSaved] = useState(saved)

  const handleBookmark = async (e) => {
    e.stopPropagation()
    try {
      if (isSaved) {
        await favouriteService.delete(dish.id)
        setIsSaved(false)
        if (onUnsave) onUnsave(dish.id)
      } else {
        await favouriteService.save(dish.id)
        setIsSaved(true)
      }
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div
      onClick={() => navigate(`/dish/${dish.id}`)}
      className="bg-white rounded-2xl overflow-hidden cursor-pointer group hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={dish.image_url}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {user && (
          <button
            onClick={handleBookmark}
            className={`absolute top-3 right-3 ...`}
          >
            <Bookmark size={15} fill={isSaved ? '#c0392b' : 'none'} />
          </button>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-medium text-stone-900 text-sm leading-snug mb-1">
          {dish.name}
        </h3>
        <div className="flex items-center gap-1 text-stone-400 text-xs mb-3">
          <MapPin size={11} />
          <span>{dish.location.name}</span>
        </div>
        <p className="text-stone-400 text-xs line-clamp-2">
          {dish.description}
        </p>
      </div>
    </div>
  )
}