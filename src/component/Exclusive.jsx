import React from 'react'
import Title from './Title'
import { assets, exclusiveOffers } from '../assets/assets'
import { motion } from 'framer-motion'

const Exclusive = () => {
 
  const cardVariants = {
    hidden: { opacity: 0, y: 100 }, 
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  }

  return (
    <div className='items-center px-6 md:px-16 lg:px-24 xl:px-32 py-8'>
      
     
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true }}
        className='flex flex-col md:flex-row items-center justify-between w-full mb-6'
      >
        <Title 
          title='EXCLUSIVE OFFER' 
          subTitle='Take advantage of our limited deals.' 
          align='left'
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className='group flex items-center gap-2 font-medium cursor-pointer max-md:mt-6'
        >
          View All Offers
          <img
            src={assets.arrowIcon}
            alt="arrow-icon"
            className='group-hover:translate-x-1 transition-all'
          />
        </motion.button>
      </motion.div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6'>
        {exclusiveOffers.map((item, index) => (
          <motion.div
            key={item._id}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            custom={index}
            viewport={{ once: true }}
            className='group relative flex flex-col items-start justify-between p-6 rounded-xl text-white bg-no-repeat bg-cover bg-center h-[320px]'
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <p className='px-3 py-3  absolute top-57 left-4 text-xs bg-white text-gray-800 font-medium rounded-full'>
              {item.priceOff}% OFF
            </p>

            <div>
              <p className='text-3xl font-medium font-playfair'>{item.title}</p>
              <p>{item.description}</p>
              <p className='invert group-hover:translate-x-1 transition-all'>
                Expires {item.expireDate}
              </p>
            </div>

            <button className='flex items-center gap-2 font-medium cursor-pointer mt-4'>
              View Offer
              <img
                className='invert group-hover:translate-x-1 transition-all'
                src={assets.arrowIcon}
                alt="arrow-icon"
              />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Exclusive
