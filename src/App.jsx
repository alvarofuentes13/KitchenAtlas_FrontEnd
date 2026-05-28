import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Explorar from './pages/Explorar'
import Guardados from './pages/Guardados'
import Login from './pages/Login'
import DishDetail from './pages/DishDetail'
import Inicio from './pages/Inicio'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/explorar" element={<Explorar />} />
        <Route path="/mis-recetas" element={<Guardados />} />
        <Route path="/dish/:id" element={<DishDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App