import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom';

const Navbar = ({setShowLogin}) => {
  const [menu,setmenu] = useState("Home");

  return (
    <div className='navbar'>
      <Link to="/"><img src={assets.logo} alt="" className= "logo "/></Link>
      <ul className='navbar-menu'>
        <li onClick={()=>setmenu("Home")} className={menu==="Home"?"active":""}>Home</li>
        <li onClick={()=>setmenu("Menu")} className={menu==="Menu"?"active":""}>Menu</li>
        <li onClick={()=>setmenu("Mobile-app")} className={menu==="Mobile-app"?"active":""}>Mobile-app</li>
        <li onClick={()=>setmenu("Contact us")} className={menu==="Contact us"?"active":""}>Contact us</li>
        </ul>
        <div className="navbar-right">
        <img src={assets.search_icon} alt=''/>
        <div className="navbar-search-icon">
        <Link to="/cart"><img src={assets.basket_icon} alt=''/></Link>
        <div className="dot"></div>
        </div>
        <button onClick={()=>setShowLogin(true)}>sign in</button>
        </div>
      </div>
  )
}

export default Navbar
