import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../component/Title'

const Addroom = () => {
  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  })

  const [input, setInput] = useState({
    roomType: '',
    pricePerNight: 0,
    amenities: {
      'Free Wifi': false,
      'Free Breakfast': false,
      'Room Service': false,
      'Mountain View': false,
      'Pool Access': false,
    },
  })

  return (
    <form className='p-6'>
      <Title
        align='left'
        font='outfit'
        title='Add Room'
        subTitle='Fill in the details carefully and accurately — room details, pricing, and amenities to enhance the user booking experience.'
      />

      {/* --- Image Upload Section --- */}
      <p className='text-gray-800 mt-10 font-medium'>Images</p>
      <div className='grid grid-cols-2 sm:flex gap-4 my-4 flex-wrap'>
        {Object.keys(images).map((key) => (
          <label htmlFor={`roomImage${key}`} key={key} className='cursor-pointer'>
            <img
              className='max-h-32 w-32 object-cover rounded-lg border border-gray-300 hover:opacity-80 transition-all duration-200'
              src={
                images[key]
                  ? URL.createObjectURL(images[key])
                  : assets.uploadArea
              }
              alt=''
            />
            <input
              type='file'
              accept='image/*'
              id={`roomImage${key}`}
              hidden
              onChange={(e) =>
                setImages({ ...images, [key]: e.target.files[0] })
              }
            />
          </label>
        ))}
      </div>

      {/* --- Room Type & Price Section --- */}
      <div className='w-full flex max-sm:flex-col sm:gap-6 mt-8'>
        <div className='flex-1 max-w-48'>
          <p className='text-gray-800 font-medium mb-2'>Room Type</p>
          <select
            value={input.roomType}
            onChange={(e) => setInput({ ...input, roomType: e.target.value })}
            className='border border-gray-300 rounded-md w-full p-2 focus:ring-1 focus:ring-blue-400 outline-none'
          >
            <option value=''>Select Room Type</option>
            <option value='Single'>Single Room</option>
            <option value='Double'>Double Room</option>
            <option value='Suite'>Suite</option>
            <option value='Deluxe'>Deluxe Room</option>
          </select>
        </div>

        <div className='flex-1 max-w-48'>
          <p className='text-gray-800 font-medium mb-2'>Price Per Night ($)</p>
          <input
            type='number'
            value={input.pricePerNight}
            onChange={(e) =>
              setInput({ ...input, pricePerNight: e.target.value })
            }
            className='border border-gray-300 rounded-md w-full p-2 focus:ring-1 focus:ring-blue-400 outline-none'
            min='0'
          />
        </div>
      </div>

      {/* --- Amenities Section --- */}
      <div className='mt-10'>
        <p className='text-gray-800 font-medium mb-3'>Amenities</p>
        <div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>
          {Object.keys(input.amenities).map((amenity) => (
            <label key={amenity} className='flex items-center gap-2'>
              <input
                type='checkbox'
                checked={input.amenities[amenity]}
                onChange={(e) =>
                  setInput({
                    ...input,
                    amenities: {
                      ...input.amenities,
                      [amenity]: e.target.checked,
                    },
                  })
                }
              />
              <span className='text-gray-700'>{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      {/* --- Submit Button --- */}
      <div className='mt-10'>
        <button
          type='submit'
          className='bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-all'
        >
          Add Room
        </button>
      </div>
    </form>
  )
}

export default Addroom
