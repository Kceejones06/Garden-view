import React from 'react'
import Navbar from '../../components/HotelOwner/Navbar'
import Slidebar from '../../components/HotelOwner/Slidebar'
import { Outlet } from 'react-router-dom'

const LayOut = () => {
  return (
    <div className='flex flex-col h-screen'>
      <Navbar />
      <div className='flex h-full'>
        <Slidebar />
        <div className='flex-1 p-4 pt-10 md:px-10 h-full'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default LayOut
