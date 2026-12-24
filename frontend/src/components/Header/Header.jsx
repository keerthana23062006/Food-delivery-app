import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'
const Header = () => {
  const navigate = useNavigate()

  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order your favourite food here!</h2>
        <p>You can expect delicious food here, prepared fresh every day with quality ingredients and authentic flavors that satisfy your cravings and make every meal special.
</p>
        <button type='button' onClick={() => navigate('/menu')}>View Menu</button>
      </div>
    </div>
  )
}

export default Header
