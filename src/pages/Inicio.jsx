import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { dishService } from '../services/dishService'

// Fix icono por defecto de Leaflet con Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function Inicio() {
  const [dishes, setDishes] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    dishService.getAll()
      .then(data => setDishes(data.filter(d => d.latitude && d.longitude)))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="h-[calc(100vh-57px)] w-full">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {dishes.map(dish => (
          <Marker
            key={dish.id}
            position={[dish.latitude, dish.longitude]}
          >
            <Popup>
              <div className="w-48">
                <img
                  src={dish.imageUrl || dish.image_url}
                  alt={dish.name}
                  className="w-full h-28 object-cover rounded-lg mb-2"
                />
                <p className="text-xs text-stone-400 mb-0.5">{dish.location}</p>
                <h3 className="font-medium text-stone-900 text-sm mb-2">{dish.name}</h3>
                <button
                  onClick={() => navigate(`/dish/${dish.id}`)}
                  className="w-full bg-[#c0392b] text-white text-xs py-1.5 rounded-lg hover:bg-[#a93226] transition-colors"
                >
                  Ver receta
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

      </MapContainer>
    </div>
  )
}