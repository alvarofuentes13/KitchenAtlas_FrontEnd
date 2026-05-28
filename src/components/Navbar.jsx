import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Bookmark, User, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-[#faf8f5] border-b border-stone-200">

      <Link to="/" className="font-serif text-xl italic text-red-800">
        Kitchen Atlas
      </Link>

      <div className="flex gap-8 text-sm text-stone-500">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'text-stone-900 font-medium' : 'hover:text-red-800 transition-colors border-dashed'
          }
        >
          Inicio
        </NavLink>
        <NavLink
          to="/explorar"
          className={({ isActive }) =>
            isActive ? 'text-stone-900 font-medium' : 'hover:text-red-800 transition-colors'
          }
        >
          Explorar
        </NavLink>
        <NavLink
          to="/mis-recetas"
          className={({ isActive }) =>
            isActive ? 'text-stone-900 font-medium' : 'hover:text-red-800 transition-colors'
          }
        >
          Mis Recetas
        </NavLink>
      </div>

      <div className="flex items-center gap-4 text-stone-500">
        {user ? (
          <>
            <span className="text-xs text-stone-400">Hola, {user.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm hover:text-[#c0392b] transition-colors"
            >
              <LogOut size={16} />
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-1.5 text-sm hover:text-stone-800 transition-colors"
          >
            <User size={16} />
          </Link>
        )}
      </div>

    </nav>
  )
}