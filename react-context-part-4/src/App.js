import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import CartContextProvider from './context/CartContext'
import Home from './components/Home'
import Products from './components/Products'
import Cart from './components/Cart'

const App = () => (
  <CartContextProvider>
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
  </CartContextProvider>
)

export default App