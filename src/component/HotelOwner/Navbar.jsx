import React from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { UserButton } from '@clerk/clerk-react'
import logo from '../../assets/logoo.jpg'
const Navbar = () => {
  return (
    <div className='flex item-center justify-between px-4 md:px-8 border-b border-gray-300 py-3  transition-all duration-300'>
        <Link to='/'>
        <img src={logo} alt="logo" className='h-15 '/>
        </Link>
      <UserButton />
    </div>
  )
}

export default Navbar
