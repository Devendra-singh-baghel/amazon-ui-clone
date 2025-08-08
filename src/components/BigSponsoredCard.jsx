import React from 'react'
import { StarRating } from '../components/componentsExport'

function BigSponsoredCard({ heading, image, price, MRP, off, vote, sale, className }) {
    return (
        <div className={`flex justify-center items-center shadow bg-white max-h-[265px] h-full max-w-2/3 w-full mx-auto border border-gray-300 cursor-pointer ${className}`}>

            <div className='bg-gray-50 cursor-pointer p-2 mx-10 w-full h-full flex items-center justify-center rounded'>
                <img src={image} alt="image" height={100} width={200} />
            </div>


            <div className='w-full bg-white mx-5 py-5 rounded-md space-y-1'>
                <p className='text-lg'>{heading}</p>

                <div className='flex'>
                    <span className='bg-red-700 text-white text-xs p-1'>{off} off</span>
                    <p className='text-red-700 text-xs mx-1'>{sale}</p>
                </div>

                <div className='flex gap-2'>
                    <div className='flex'>
                        <span className='text-sm mt-0.5'>₹</span>
                        <span className='font-medium text-3xl'>{price}</span>
                        <span className='text-sm mt-0.5'>00</span>
                    </div>
                    <div className='flex items-center'>
                        <span className='line-through'>₹{MRP}</span>
                    </div>
                </div>

                <button
                    type="button"
                    className='bg-amber-500 hover:bg-amber-600 rounded-full px-4 py-1.5 text-sm cursor-pointer'
                >Shop now</button>
            </div>
        </div>
    )
}

export default BigSponsoredCard
