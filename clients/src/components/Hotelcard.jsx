import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const HotelCard = ({ room, index }) => {
  return (
    <Link
      to={'/rooms/' + room._id}
      onClick={() => scrollTo(0, 0)}
      key={room._id}
      className='relative max-w-70 w-full rounded-xl overflow-hidden bg-white text-gray-500/90 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]'
    >
      <img src={room.images[0]} alt={room.hotel.name} className='w-full h-48 object-cover' />

      {/* Best Seller Badge */}
      {index % 3 === 0 && (
        <p className='px-3 py-1 absolute top-3 left-3 text-xs bg-white text-gray-800 font-medium rounded-full shadow'>
          Exclusive offer
        </p>
      )}

      <div className='p-4 pt-5'>
        {/* Hotel Name and Rating */}
        <div className='flex items-center justify-between'>
          <p className='font-playfair text-xl font-medium text-gray-800'>{room.hotel.name}</p>
          <div className='flex items-center gap-1'>
            <img src={assets.starIconFilled} alt="star-icon" className='w-4 h-4' /> 4.5
          </div>
        </div>

        {/* Location */}
        <div className='flex items-center gap-1 text-sm mt-1'>
          <img src={assets.locationIcon} alt="location-icon" className='w-4 h-4' />
          <span>{room.hotel.address}</span>
        </div>

        {/* Price and Button */}
        <div className='flex items-center justify-between mt-4'>
         <p className='text-xl text-gray-800 flex items-center gap-1'>
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24">
    <text x="0" y="18" fontSize="18" fontFamily="Arial, sans-serif">&#8358;</text>
  </svg>
  {Number(room.pricePerNight).toLocaleString('en-NG')}
  <span className='text-sm text-gray-500 ml-1'>/night</span>
</p>


          <button className='px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50 transition-all cursor-pointer'>
            Book Now
          </button>
        </div>
      </div>
    </Link>
  )
}

export default HotelCard
