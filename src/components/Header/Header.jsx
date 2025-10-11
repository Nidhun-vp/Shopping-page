import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className='header'>
      <Link to='/' style={{textDecoration:"none",color:"#fff"}}>
         <h1>QuickKart</h1>
      </Link>
        
        <Link to='/Logout'>
          <button className='log-out'>Logout</button>
        </Link>
        

    </header>
  )
}

export default Header