import React from 'react'
import { assets } from '../assets/assets'
import { StarRating } from '../components/componentsExport'

function SponsoredCard({ heading, image, price, MRP, off, vote, sale, className }) {
    return (
        <div className={`flex justify-center items-center shadow-md bg-gray-100 max-h-[246px] h-full max-w-[310px] w-full mx-auto ${className}`}>

            <div className='cursor-pointer p-2'>
                <img src={image} alt="image" />
            </div>

            <div className='w-full bg-white px-3 py-2 space-y-2 rounded-md'>
                <p className='leading-5.5'>{heading}</p>
                <div className='flex items-center space-x-1'>
                    <StarRating rating="4" />
                    <span className='text-gray-400'>{vote}</span>
                </div>
                <span className='bg-red-700 text-white text-sm p-1'>{off} off</span>
                <p className='text-red-700 text-xs mt-1'>{sale}</p>
                <div>
                    <div className='flex gap-1'>
                        <span className='text-red-700 font-light'>-{off}</span>
                        <div className='flex'>
                            <span className='text-xs mt-0.5'>₹</span>
                            <span className='font-semibold'>{price}</span>
                            <span className='text-xs mt-0.5'>00</span>
                        </div>
                    </div>
                    <div className='flex text-gray-500 text-xs'>
                        <span>M.R.P.:</span>
                        <span className='line-through'>{MRP}</span>
                        <div className='ml-4 font-bold'>
                            <span className='text-amber-600'>✓</span>
                            <span className='text-blue-500'>Prime</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SponsoredCard
