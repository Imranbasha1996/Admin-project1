import React from 'react'
import './Sidebar.css'
import { NavLink } from 'react-router-dom'


const Sidebar = () => {
  return (

    <div className='sidebar'>

      <div className="sidebar-options">

        <NavLink to='/movies' className="sidebar-option">
          <img src="vite.svg" alt="Movies" />
          <p>Movies</p>
      </NavLink>

      < NavLink  to ='/bookings'className="sidebar-option">
        <img src="vite.svg" alt="Bookings" />
        <p>Booking</p>
      </NavLink>

      <NavLink  to ='/List'className="sidebar-option">
        <img src="vite.svg" alt="List" />
        <p>List</p>
      </NavLink>




    </div>



    </div >

  )
}

export default Sidebar
