import { useState } from 'react'

import './App.css'
import Navbar from './compontens/Navbar/Navbar'
import Sidebar from './compontens/sidebar/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Movies from './Pages/Movies/Movies'
import Bookings from './Pages/Bookings/Bookings'  

import { ToastContainer } from 'react-toastify'
import List from './Pages/Lists/List'
function App({url}) {
  const [count, setCount] = useState(0)

  return (
    <>
    <ToastContainer/>
      <Navbar/>
      <div className='app-content'>
        <Sidebar/>

        <Routes>
          <Route path="/movies" element={<Movies urlprop={url} />} />
          <Route path="/bookings" element={<Bookings urlprop={url} />} />
          <Route path="/list" element={<List />} />
          
        </Routes>
      </div>
    </>
  )
}

export default App
