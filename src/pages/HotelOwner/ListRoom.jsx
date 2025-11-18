import React, { useState } from 'react'
import { roomsDummyData } from '../../assets/assets'
import Title from '../../component/Title'

const ListRoom = () => {
  const [rooms, setRooms] = useState(roomsDummyData)

  // Toggle availability for each room
  const handleToggle = (index) => {
    const updatedRooms = [...rooms]
    updatedRooms[index].isAvailable = !updatedRooms[index].isAvailable
    setRooms(updatedRooms)
  }

  return (
    <div>
      <Title
        align='left'
        font='outfit'
        title='Room Listing'
        subTitle='View, edit, or manage all listed rooms. Keep the information up to date to provide the best experience for users.'
      />

      <p className='text-gray-500 mt-8'>All Rooms</p>

      <div className='w-full max-w-5xl text-left border border-gray-300 rounded-lg max-h-96 overflow-y-scroll shadow-sm'>
        <table className='w-full border-collapse'>
          <thead className='bg-gray-100 sticky top-0'>
            <tr>
              <th className='py-3 px-4 text-gray-800 font-semibold'>Name</th>
              <th className='py-3 px-4 text-gray-800 font-semibold'>Facilities</th>
              <th className='py-3 px-4 text-gray-800 font-semibold text-center'>Price / Night</th>
              <th className='py-3 px-4 text-gray-800 font-semibold text-center'>Availability</th>
            </tr>
          </thead>

          <tbody className='text-sm'>
            {rooms.map((item, index) => (
              <tr key={index} className='hover:bg-gray-50'>
                <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                  {item.roomType}
                </td>

                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                  {item.amenities.join(', ')}
                </td>

                <td className='py-3 px-4 text-gray-700 border-t border-gray-300 text-center'>
                  ₹{item.pricePerNight}
                </td>

                <td className='py-3 px-4 border-t border-gray-300 text-center'>
                  <label className='relative inline-flex items-center cursor-pointer'>
                    <input
                      type='checkbox'
                      className='sr-only peer'
                      checked={item.isAvailable}
                      onChange={() => handleToggle(index)}
                    />
                    <div className='w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition-colors duration-300'></div>
                    <span className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ease-in-out peer-checked:translate-x-6'></span>
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListRoom
