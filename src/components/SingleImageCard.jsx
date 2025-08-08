import React from 'react'
import { assets } from '../assets/assets'

function SingleImageCard({ heading, image, linkText }) {
  return (
    <div className='flex flex-col shadow-md max-w-88 px-5 w-full h-[420px] bg-white'>
      <h2 className='text-xl font-bold pt-5'>{heading}</h2>

      <div className='cursor-pointer py-3 mb-1.5'>
        <img src={image} alt="image" className='h-[276px] w-[344px]' />
      </div>

      <span className='text-xs text-[#2162a1] hover:text-gray-800 font-medium py-2 cursor-pointer'>
        {linkText}
      </span>
    </div>
  )
}

export default SingleImageCard
