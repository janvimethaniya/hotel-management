import React from 'react'
import Title from './Title'
import testimonial from '../assets/testimonials.jpg'
import testi from '../assets/tesi.jpg'
import testi1 from '../assets/client.jpg'
import { motion } from 'framer-motion'

const Testimonial = () => {
  // Variants for different animation directions
  const cardVariants = {
    left: { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
    bottom: { hidden: { opacity: 0, y: 80 }, visible: { opacity: 1, y: 0 } },
    right: { hidden: { opacity: 0, x: 80 }, visible: { opacity: 1, x: 0 } },
  }

  return (
    <motion.div
      className="flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-16 overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      {/* Title Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <Title
          title="What Our Guests Say"
          subTitle="Discover why discerning travelers consistently choose QuickStay across the world."
        />
      </motion.div>

      {/* Testimonial Cards */}
      <div className="flex flex-wrap items-center justify-center gap-9 pt-22">
        {/* Card 1 - from left */}
        <motion.div
          variants={cardVariants.left}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-sm w-80 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5 relative"
        >
          <div className="flex flex-col items-center px-5 py-4">
            <img
              className="h-24 w-24 absolute -top-14 rounded-full border-4 border-white"
              src={testimonial}
              alt="userImage1"
            />
            <div className="pt-12 text-center">
              <h1 className="text-lg font-medium text-gray-800">Donald Jackman</h1>
              <p className="text-gray-600">Content Creator</p>
            </div>
          </div>
          <p className="text-gray-500 px-6 text-center">
            I've been using QuickStay for nearly two years, and it’s been incredibly
            user-friendly, making my travel stays much easier.
          </p>
          <div className="flex justify-center pt-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  width="18"
                  height="18"
                  viewBox="0 0 22 20"
                  fill="#FF532E"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z" />
                </svg>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card 2 - from bottom */}
        <motion.div
          variants={cardVariants.bottom}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-sm w-80 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5 relative"
        >
          <div className="flex flex-col items-center px-5 py-4">
            <img
              className="h-24 w-24 absolute -top-14 rounded-full border-4 border-white"
              src={testi}
              alt="userImage2"
            />
            <div className="pt-12 text-center">
              <h1 className="text-lg font-medium text-gray-800">Richard Nelson</h1>
              <p className="text-gray-600">Instagram Influencer</p>
            </div>
          </div>
          <p className="text-gray-500 px-6 text-center">
            I’ve been using QuickStay for all my brand trips — it’s smooth,
            reliable, and always finds the perfect stay.
          </p>
          <div className="flex justify-center pt-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  width="18"
                  height="18"
                  viewBox="0 0 22 20"
                  fill="#FF532E"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z" />
                </svg>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card 3 - from right */}
        <motion.div
          variants={cardVariants.right}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-sm w-80 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5 relative"
        >
          <div className="flex flex-col items-center px-5 py-4">
            <img
              className="h-24 w-24 absolute -top-14 rounded-full border-4 border-white"
              src={testi1}
              alt="userImage3"
            />
            <div className="pt-12 text-center">
              <h1 className="text-lg font-medium text-gray-800">James Washington</h1>
              <p className="text-gray-600">Marketing Manager</p>
            </div>
          </div>
          <p className="text-gray-500 px-6 text-center">
            Excellent service and great hotel deals! QuickStay always gives me the
            best experience when traveling.
          </p>
          <div className="flex justify-center pt-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  width="18"
                  height="18"
                  viewBox="0 0 22 20"
                  fill="#FF532E"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.525.464a.5.5 0 0 1 .95 0l2.107 6.482a.5.5 0 0 0 .475.346h6.817a.5.5 0 0 1 .294.904l-5.515 4.007a.5.5 0 0 0-.181.559l2.106 6.483a.5.5 0 0 1-.77.559l-5.514-4.007a.5.5 0 0 0-.588 0l-5.514 4.007a.5.5 0 0 1-.77-.56l2.106-6.482a.5.5 0 0 0-.181-.56L.832 8.197a.5.5 0 0 1 .294-.904h6.817a.5.5 0 0 0 .475-.346z" />
                </svg>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Testimonial
