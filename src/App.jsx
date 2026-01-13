import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
// import Hero from './components/Hero'
// import TopPackages from './components/TopPackages'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Packages from './pages/Packages'
import Contact from './pages/Contact'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'


const App = () => {
  return (
 <BrowserRouter>
  <Navbar />
   <Routes>
    <Route path="/" element={<Home />} /> 
    <Route path="/packages" element={<Packages />} /> 
    <Route path="/about" element={<About />} /> 
   <Route path="/contact" element={<Contact />} /> 
  </Routes> 
  <Footer />
</BrowserRouter>

  )
}

export default App