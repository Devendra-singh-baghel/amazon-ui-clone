import React from 'react'
import { assets } from '../assets/assets'
import { FaCaretUp } from "react-icons/fa";

function PrimeCard({ heading, image, para }) {
    return (
        <div className='z-50 relative'>
            <FaCaretUp className='size-7 text-white absolute -top-4.5 left-11' />
            <div className='flex flex-col shadow-md max-w-88 px-5 w-full h-[410px] bg-white rounded-sm'>
                <h2 className='text-2xl font-bold pt-3 text-center'>{heading}</h2>

                <span className='text-xs text-center py-3'>{para}</span>
                <div className='cursor-pointer mb-5 bg-[#0578FF]'>
                    <img src={image} alt="image" className='' />
                </div>

                <button
                    type="button"
                    className='w-full bg-amber-300 hover:bg-amber-400 rounded-full p-2 text-xs cursor-pointer'
                >Join Prime Now
                </button>

                <div className='flex justify-end gap-1 mt-1 px-3'>
                    <img src={assets.prime_logo1} alt="" className='h-[20px] w-[50px] mt-[3px]' />
                    <img src={assets.prime_logo2} alt="" className='h-[18px] w-[40px]' />
                </div>
            </div>
        </div>
    )
}

export default PrimeCard
