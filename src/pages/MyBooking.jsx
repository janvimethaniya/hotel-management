import React, { useState } from 'react'
import { assets, userBookingsDummyData } from '../assets/assets'
import Title from '../component/Title'

const MyBooking = () => {
  const [bookings, setBookings] = useState(userBookingsDummyData)

  return (
    <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
      <Title
        title='My Bookings'
        subTitle='Easily manage your past, current and upcoming hotel reservations in one place.'
        align='left'
      />

      {/* table header */}
      <div className='max-w-6xl mt-8 w-full text-gray-800'>
        <div className='hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
          <div>Hotels</div>
          <div>Date & Timing</div>
          <div>Payment</div>
        </div>

        {/* bookings list */}
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className='grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t'
          >
            {/* Hotel Details */}
            <div className='flex flex-col md:flex-row items-start'>
              <img
                src={booking.room.images[0]}
                alt='hotel-img'
                className='w-44 h-32 rounded shadow object-cover'
              />
              <div className='flex flex-col gap-1.5 md:ml-4 mt-3 md:mt-0'>
                <p className='font-playfair text-2xl'>
                  {booking.hotel.name}{' '}
                  <span className='font-inter text-sm'>
                    ({booking.room.roomType})
                  </span>
                </p>

                <div className='flex items-center gap-1 text-sm text-gray-500'>
                  <img src={assets.locationIcon} alt='location-icon' />
                  <span>{booking.hotel.address}</span>
                </div>

                <div className='flex items-center gap-1 text-sm text-gray-500'>
                  <img src={assets.guestsIcon} alt='guests-icon' />
                  <span>{booking.guests}</span>
                </div>

                <p className='text-base font-medium'>
                  Total: ${booking.totalPrice}
                </p>
              </div>
            </div>

            {/* Date and Time */}
            <div className='text-gray-500 text-sm flex flex-col justify-center'>
              <p>
                <span className='font-medium text-gray-700'>Check-in:</span>{' '}
                {new Date(booking.checkInDate).toDateString()}
              </p>
              <p className='mt-2'>
                <span className='font-medium text-gray-700'>Check-out:</span>{' '}
                {new Date(booking.checkOutDate).toDateString()}
              </p>
            </div>

            {/* Payment Status */}
            <div className='flex flex-col items-center justify-center text-center'>
              <div className='flex items-center gap-2 mb-2'>
                <div
                  className={`h-3 w-3 rounded-full ${
                    booking.isPaid ? 'bg-green-500' : 'bg-red-500'
                  }`}
                ></div>
                <p
                  className={`text-sm font-semibold ${
                    booking.isPaid ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {booking.isPaid ? 'Paid' : 'Unpaid'}
                </p>
              </div>

              {!booking.isPaid && (
                <button className='px-4 py-1.5 text-xs border border-gray-400 rounded-full hover:bg-gray-100 transition-all cursor-pointer'>
                  Pay Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyBooking
