import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { UserButton } from '@clerk/clerk-react'

const Navbar = () =>{
    return (
        <div className='flex items-center justify-between px-4 md:px border-b border-gray-300
         py-3 bg-white transition-all duration-300'>
             <Link to='/'>
             <img src={assets.gardenlogo} alt="gardenLogo" className='h-6 ' />
             </Link>
             <UserButton/>
        </div>
    )
}

export default Navbar