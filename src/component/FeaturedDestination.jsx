import React from 'react'
import HotelCard from './HotelCard'
import { roomsDummyData } from '../assets/assets'
import Title from './Title'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const FeaturedDestination = () => {
  const navigate = useNavigate()

  // Animation Variants
  const cardVariant = {
    hidden: { opacity: 0, x: -100 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: 'easeOut' }
    })
  }

  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-70 py-20'>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <Title
          title="Featured Destination"
          subTitle="Experience comfort and luxury in our handpicked selection of hotels."
        />
      </motion.div>

      <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
        {roomsDummyData.slice(0, 3).map((room, index) => (
          <motion.div
            key={room._id}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            custom={index}
            viewport={{ once: true }}
          >
            <HotelCard room={room} index={index} />
          </motion.div>
        ))}
      </div>

      <motion.button
        onClick={() => { navigate('/rooms'); scrollTo(0, 0) }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className='my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded bg-orange-400 hover:bg-pink-400 transition-all cursor-pointer'
      >
        View All Destination
      </motion.button>
    </div>
  )
}

export default FeaturedDestination
