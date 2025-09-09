import React from 'react'
import { Link } from "react-router-dom";
import '../css/NavBar.css'; 
import MovieLogo from '../assets/MovieLogo.svg'

function NavBar() {
  return (
    <nav className='navbar'>
        <div className='navbar-brand'>
            <Link to="/">
            <div className='logo-container'>
              <img className='logo-img' src={MovieLogo} alt="Logo" />
              <p className='logo-name'>CINEWHIZ</p>
            </div>
            </Link>
        </div>
        <div className="navbar-links">
            <Link to="/" className='nav-link'>Home</Link>
            <Link to="/favorites" className='nav-link'>Favourites</Link>
        </div>
    </nav>
  )
}
  
export default NavBar