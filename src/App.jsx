import React from 'react'
import Navbar from './component/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import AllPages from './pages/AllPages'
import Footer from './component/Footer'
import RoomDetails from './pages/RoomDetails'
import MyBooking from './pages/MyBooking'
import HotelReg from './component/HotelReg'
import Layout from './pages/HotelOwner/Layout'
import Dashboard from './pages/HotelOwner/Dashboard'
import Addroom from './pages/HotelOwner/Addroom'
import ListRoom from './pages/HotelOwner/ListRoom'
import About from './component/About'
import Experience from "./component/Experience";

const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner");

  return (
    <>
      <div>
        {!isOwnerPath && <Navbar />}
        {false && <HotelReg />}
        <div className='min-h-[70vh]'>

          <Routes>
            {/* Public routes */}
            <Route path='/' element={<Home />} />  
               <Route path="/about" element={<About />} /> 
               <Route path="/experience" element={<Experience />} /> 
            <Route path='/rooms' element={<AllPages />} />  
            <Route path='/rooms/:id' element={<RoomDetails />} />  
            <Route path='/my-bookings' element={<MyBooking />} />  
           


            {/* Owner routes */}
            <Route path='/owner' element={<Layout />}>
              <Route index element={<Dashboard />} />
              {/* ✅ use relative paths here */}
              <Route path='add-room' element={<Addroom />} />  
              <Route path='list-room' element={<ListRoom />} />  
            </Route>
          </Routes>

        </div>
        {/* <Footer /> */}
      </div>
    </>
  )
}

export default App
