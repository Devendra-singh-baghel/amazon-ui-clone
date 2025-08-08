import React from 'react'

function SimpleCard({ heading, image, linkText, className }) {
    return (
        <div className={`flex flex-col shadow-md max-w-88 w-full px-5 py-5 bg-white ${className}`}>
            <h2 className='text-xl font-bold pb-4 pr-5'>{heading}</h2>

            <button 
            type="button"
            className='w-full bg-amber-300 hover:bg-amber-400 rounded-full p-2 text-xs cursor-pointer'
            >Sign in securely</button>
        </div>
    )
}

export default SimpleCard
