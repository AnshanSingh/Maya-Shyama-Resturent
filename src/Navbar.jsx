import React from 'react'
import './navbar.css'

const Navbar = () => {
  return (
    <div className="main-box">
    <nav className='navbar navbar-expand-lg'>
      <div className="container mt-3">
        <a className='navbar-brand' href="#"><i class="fa-solid fa-utensils"></i><span className="font-dancing-script">Maya Shayma</span></a>
        <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='#navbarSupportedContent' aria-controls='navbarSupportedContent' aria-expanded='false' aria-label='Toggle navigation'>
          {/* <span className='navbar-toggler-icon text-white'></span> */}
          <i className="fa-solid fa-bars text-white fs-2"></i>
        </button>
        <div className="collapse navbar-collapse" id='navbarSupportedContent'>
          <ul className='navbar-nav w-100 justify-content-around mb-2 mb-lg-0'>
            <li className='nav-item'>
              <a className='nav-link' aria-current='page' href="#">Home</a>
            </li>
            <li className='nav-item'>
              <a className='nav-link' href="#">About Us</a>
            </li>
             <li className='nav-item'>
              <a className='nav-link' href="#">Service</a>
            </li>
             <li className='nav-item'>  
              <a className='nav-link' href="#">Contact</a>
            </li>
             <li className='nav-item'>
              <a className='nav-link' href="#">Our Gallery</a>
            </li>
            <li className='nav-item ms-5'>
              <a className='nav-link' href="#"><i class="fa-solid fa-magnifying-glass"></i></a>
            </li>
             <li className='nav-item'>
              <a className='nav-link' href="#">Get In Touch</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    </div>
  )
}

export default Navbar
