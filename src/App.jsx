import { Route, Router, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from './pages/Home'
import Cart from "./pages/Cart"
import Favorite from "./pages/Favorite"

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/cart" element={<Cart/>} />
        <Route path="/favorite" element={<Favorite/>}/>
      </Routes>
    </>
  )
}

export default App
