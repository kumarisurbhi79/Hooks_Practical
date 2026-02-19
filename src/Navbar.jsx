import React from 'react'
import { Link } from 'react-router-dom'
import './App.css'
function Navbar() {
  return (
    <div className="navbar">
         <Link to='/'>Home</Link>
        <Link to='/About'>About</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/Products'>Products</Link>
    </div>
  )
}

export default Navbar