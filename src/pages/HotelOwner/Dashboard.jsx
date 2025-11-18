import React, { useState } from 'react'
import Title from '../../component/Title'
import { assets, dashboardDummyData } from '../../assets/assets'

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(dashboardDummyData)

  return (
    <div className='p-6'>
      {/* Page Title */}
      <Title
        align='left'
        font='outfit'
        title='Dashboard'
        subTitle='Monitor your room listings, track bookings, and analyze revenue — all in one place.'
      />

      {/* Main layout (cards + table side-by-side) */}
      <div className='flex flex-col lg:flex-row gap-8 my-8'>

        {/* LEFT SIDE: Stats Cards */}
        <div className='flex flex-col gap-4 w-full lg:w-1/3'>
          {/* Total bookings */}
          <div className='bg-white border border-primary/10 rounded-xl shadow-sm flex items-center p-4'>
            <img src={assets.totalBookingIcon} alt="bookings" className='hidden sm:block h-10' />
            <div className='flex flex-col sm:ml-4 font-medium'>
              <p className='text-blue-500 text-lg'>Total Bookings</p>
              <p className='text-neutral-600 text-base'>{dashboardData.totalBookings}</p>
            </div>
          </div>

          {/* Total revenue */}
          <div className='bg-white border border-primary/10 rounded-xl shadow-sm flex items-center p-4'>
            <img src={assets.totalRevenueIcon} alt="revenue" className='hidden sm:block h-10' />
            <div className='flex flex-col sm:ml-4 font-medium'>
              <p className='text-blue-500 text-lg'>Total Revenue</p>
              <p className='text-neutral-600 text-base'>{dashboardData.totalRevenue}</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Recent Bookings Table */}
        <div className='w-full lg:w-2/3'>
          <h2 className='text-xl text-blue-950/70 font-medium mb-4'>Recent Bookings</h2>
          <div className='w-full border border-gray-300 rounded-lg max-h-80 overflow-y-auto shadow-sm'>
            <table className='w-full text-sm text-left'>
              <thead className='bg-gray-100 sticky top-0'>
                <tr>
                  <th className='py-3 px-4 text-gray-800 font-medium'>User Name</th>
                  <th className='py-3 px-4 text-gray-800 font-medium'>Room Name</th>
                  <th className='py-3 px-4 text-gray-800 font-medium text-center'>Total Amount</th>
                  <th className='py-3 px-4 text-gray-800 font-medium text-center'>Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {dashboardData.bookings.map((item, index) => (
                  <tr key={index} className='border-t hover:bg-gray-50'>
                    <td className='py-3 px-4 text-gray-700'>{item.user.username}</td>
                    <td className='py-3 px-4 text-gray-700'>{item.room.roomType}</td>
                    <td className='py-3 px-4 text-gray-700 text-center'>${item.totalPrice}</td>
                    <td className='py-3 px-4 text-center'>
                      <button
                        className={`py-1 px-3 text-xs rounded-full font-medium ${
                          item.isPaid
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {item.isPaid ? 'Completed' : 'Pending'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
