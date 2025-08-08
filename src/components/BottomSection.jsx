import React from 'react'

function BottomSection() {
    return (
        <div className='flex flex-col justify-center items-center border-t border-b border-gray-300 w-full py-5 bg-white z-50'>
            <h2 className='text-2xl font-bold pb-4 pr-5'>See personalized recommendations</h2>

            <button
                type="button"
                className='w-1/6 bg-amber-300 hover:bg-amber-400 rounded-full p-2 text-xs cursor-pointer'
            >Sign in</button>

            <div className='text-xs mt-1'>
                <span>New customer?</span>
                <span className='text-blue-700 underline hover:text-gray-700 cursor-pointer ml-1'>Start here.</span>
            </div>
        </div>
    )
}

export default BottomSection
