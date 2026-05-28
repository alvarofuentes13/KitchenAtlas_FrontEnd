import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authService } from '../services/authService'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setError(null)
    setLoading(true)
    try {
      const data = isRegister
        ? await authService.register(name, email, password)
        : await authService.login(email, password)

      login(data.user, data.token)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-10 w-full max-w-md">

        {/* Logo */}
        <h1 className="font-serif text-2xl italic text-stone-900 mb-1 text-center">
          Kitchen Atlas
        </h1>
        <p className="text-stone-400 text-sm text-center mb-8">
          {isRegister ? 'Crea tu cuenta' : 'Inicia sesión y ponte a cocinar'}
        </p>

        {/* Nombre (solo registro) */}
        {isRegister && (
          <div className="mb-4">
            <label className="text-xs text-stone-500 mb-1 block">Nombre</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm text-stone-700 outline-none focus:border-stone-400 transition-colors"
            />
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <label className="text-xs text-stone-500 mb-1 block">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="chef@kitchenatlas.com"
            className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm text-stone-700 outline-none focus:border-stone-400 transition-colors"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-xs text-stone-500 mb-1 block">Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-2.5 border border-stone-200 rounded-lg text-sm text-stone-700 outline-none focus:border-stone-400 transition-colors"
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-xs mb-4 text-center">{error}</p>
        )}

        {/* Botón */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-[#c0392b] text-white py-2.5 rounded-lg text-sm font-medium hover:bg-[#a93226] transition-colors disabled:opacity-50"
        >
          {loading ? 'Cargando...' : isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
        </button>

        {/* Toggle login/register */}
        <p className="text-center text-xs text-stone-400 mt-6">
          {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-[#c0392b] hover:underline"
          >
            {isRegister ? 'Inicia sesión' : 'Regístrate'}
          </button>
        </p>

      </div>
    </div>
  )
}