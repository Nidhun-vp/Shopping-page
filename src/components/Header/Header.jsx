import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className='header'>
      <Link to='/' style={{ textDecoration: "none", color: "#fff" }}>
        <h1>E-commerce</h1>
      </Link>

      <div>
        <Link to='/add-product'>
          <button className='add-btn'>Add</button> 
        </Link>
        <Link to='/logout'>
          <button className='log-out'>Logout</button>
        </Link>
      </div>
    </header>
  )
}

export default Header
