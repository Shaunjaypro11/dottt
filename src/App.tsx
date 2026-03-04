import { Routes, Route, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import Shop from "./pages/Shop"
import About from "./pages/About"
import Services from "./pages/Services"
import Contact from "./pages/Contact"
import Orders from "./pages/Orders"

function App() {

  const location = useLocation()

  return (
    <>
      {/* Hide navbar on home */}
      {location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </>
  )
}

export default App