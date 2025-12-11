import React from 'react';
import { assets, cities } from '../assets/assets';

const Hero = () => {
  return (
    <div
      className='flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white 
      bg-[url("/src/assets/pic8.jpg")] bg-no-repeat bg-cover bg-center h-screen'
    >
      {/* Badge */}
      <p className='bg-black px-3 py-1 rounded-full mt-20 text-sm md:text-base'>
        Garden View Hotel Experience
      </p>

      {/* Heading */}
      <h1 className='font-playfair mt-4 text-2xl md:text-[56px] md:leading-[56px] font-bold max-w-full md:max-w-xl'>
        Discover Your Perfect Gateway Destination
      </h1>

      {/* Description */}
      <p className='mt-2 text-sm md:text-base text-black max-w-full md:max-w-lg'>
        Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today.
      </p>

      {/* Form */}
      <form className='bg-white text-gray-700 rounded-lg mt-6 w-full flex flex-col md:flex-row md:items-center gap-4 p-4 md:p-6'>
        
        {/* Destination */}
        <div className='flex flex-col'>
          <label className='flex items-center gap-2 text-sm md:text-base'>
            <img src={assets.calenderIcon} alt="icon" className='h-4 md:h-5' />
            Destination
          </label>
          <input
            list='destinations'
            id='destinationInput'
            type='text'
            className='rounded border border-gray-200 px-3 py-2 mt-1 text-sm md:text-base outline-none w-full'
            placeholder='Type here'
            required
          />
          <datalist id='destinations'>
            {cities.map((city, index) => (
              <option value={city} key={index} />
            ))}
          </datalist>
        </div>

        {/* Check-in */}
        <div className='flex flex-col'>
          <label className='flex items-center gap-2 text-sm md:text-base'>
            <img src={assets.calenderIcon} alt="icon" className='h-4 md:h-5' />
            Check-in
          </label>
          <input
            id='checkIn'
            type='date'
            className='rounded border border-gray-200 px-3 py-2 mt-1 text-sm md:text-base outline-none w-full'
          />
        </div>

        {/* Check-out */}
        <div className='flex flex-col'>
          <label className='flex items-center gap-2 text-sm md:text-base'>
            <img src={assets.calenderIcon} alt="icon" className='h-4 md:h-5' />
            Check-out
          </label>
          <input
            id='checkOut'
            type='date'
            className='rounded border border-gray-200 px-3 py-2 mt-1 text-sm md:text-base outline-none w-full'
          />
        </div>

        {/* Guests */}
        <div className='flex flex-col'>
          <label className='text-sm md:text-base'>Guests</label>
          <input
            min={1}
            max={4}
            id='guests'
            type='number'
            className='rounded border border-gray-200 px-3 py-2 mt-1 text-sm md:text-base outline-none w-full'
            placeholder='0'
          />
        </div>

        {/* Search Button */}
        <button className='flex items-center justify-center gap-2 rounded-md bg-black text-white px-4 py-2 mt-2 md:mt-0 hover:bg-gray-800 transition-all w-full md:w-auto'>
          <img src={assets.searchIcon} alt="search" className='h-5 md:h-6' />
          <span>Search</span>
        </button>
      </form>
    </div>
  );
};

export default Hero;
