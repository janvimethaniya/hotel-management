import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import heroImage from '../assets/heroImage.png'

const Hero = () => {
  const cities = ["Goa", "Mumbai", "Jaipur", "Shimla", "Kerala"];

  // Animation presets
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const fadeZoom = {
    hidden: { scale: 1.1, opacity: 0.6 },
    show: { scale: 1, opacity: 1, transition: { duration: 2, ease: "easeOut" } },
  };

  return (
    <motion.div
      className='relative flex flex-col items-start justify-center px-6 md:px-6 lg:px-21 xl:px-32 text-white bg-no-repeat bg-cover bg-center h-screen overflow-hidden'
    >
      {/* Background Image Animation */}
      <motion.div
        variants={fadeZoom}
        initial="hidden"
        animate="show"
        className='absolute inset-0 bg-cover bg-center'
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <motion.div
        initial="hidden"
        animate="show"
        className='relative z-10 flex flex-col'
      >
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className='bg-[#49B9FF]/60 px-3.5 py-1 rounded-full mt-20 inline-block backdrop-blur-sm'
        >
          The Ultimate Hotel Experience
        </motion.p>

        <motion.h1
          variants={fadeLeft}
          initial="hidden"
          animate="show"
          className='font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-[56px] font-bold max-w-xl mt-4'
        >
          Discover Your Perfect Getaway Destination
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className='max-w-xl mt-2 text-sm md:text-base text-gray-200'
        >
          Escape the ordinary and step into a world of luxury and comfort. From tranquil beaches to cozy hill retreats, find your dream stay with us.
        </motion.p>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
          className='bg-white text-gray-600 rounded-lg px-6 py-4 flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto mt-8 shadow-lg'
        >

          {/* Destination */}
          <div>
            <div className='flex items-center gap-2'>
              <img src={assets.locationIcon} alt="" className='h-4' />
              <label htmlFor="destinationInput">Destination</label>
            </div>
            <input
              list='destination'
              id="destinationInput"
              type="text"
              className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
              placeholder="Type here"
              required
            />
            <datalist id='destination'>
              {cities.map((city, index) => (
                <option value={city} key={index} />
              ))}
            </datalist>
          </div>

          {/* Check In */}
          <div>
            <div className='flex items-center gap-2'>
              <img src={assets.calenderIcon} alt="" className='h-4' />
              <label htmlFor="checkIn">Check in</label>
            </div>
            <input id="checkIn" type="date" className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
          </div>

          {/* Check Out */}
          <div>
            <div className='flex items-center gap-2'>
              <img src={assets.calenderIcon} alt="" className='h-4' />
              <label htmlFor="checkOut">Check out</label>
            </div>
            <input id="checkOut" type="date" className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
          </div>

          {/* Guests */}
          <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
            <label htmlFor="guests">Guests</label>
            <input
              min={1}
              max={4}
              id="guests"
              type="number"
              className="rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none w-16"
              placeholder="0"
            />
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1'
          >
            <img src={assets.searchIcon} alt="searchIcon" className='h-7' />
            <span>Search</span>
          </motion.button>
        </motion.form>
      </motion.div>
    </motion.div>
  )
}

export default Hero
