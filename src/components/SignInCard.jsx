import React from 'react'
import { FaCaretUp } from "react-icons/fa";

function SignInCard() {
    return (
        <div className='z-50 relative'>
            <FaCaretUp className='size-7 text-white absolute -top-4.5 right-22' />
            <div className='flex flex-col shadow-md pt-4 px-4 bg-white rounded-sm'>

                <div className='flex flex-col justify-center items-center'>
                    <button
                        type="button"
                        className='w-1/2 bg-amber-300 hover:bg-amber-400 hover:underline rounded-lg p-2 text-xs cursor-pointer'
                    >Sign in
                    </button>

                    <div className='text-xs space-x-1 py-2 text-center'>
                        <span>New customer?</span>
                        <span className='text-blue-800 underline hover:text-[#ff6a00]'>Start here.</span>
                    </div>
                </div>

                <hr className='text-gray-200 ml-2'/>

                <div className='flex justify-between pt-3 pb-2 signincard'>
                    <div className='pr-24'>
                        <h2 className='font-bold pl-2 mb-2'>Your Account</h2>

                        <ul className='text-xs text-gray-700 pl-2 space-y-1.5'>
                            <li>Create a Wish List</li>
                            <li>Wish from Any Website</li>
                            <li>Baby Wishlist</li>
                            <li>Discover Your Style</li>
                            <li>Explore Showroom</li>
                        </ul>
                    </div>

                    <div className='border-l border-gray-200 pr-6 pb-2'>
                        <h2 className='font-bold pl-5 mb-2'>Your Account</h2>

                        <ul className='text-xs text-gray-700 pl-5 space-y-1.5'>
                            <li>Your Account</li>
                            <li>Your Orders</li>
                            <li>Your Wish List</li>
                            <li>Keep Shopping for</li>
                            <li>Your Recommendations</li>
                            <li>Your Prime Membership</li>
                            <li>Your Prime Video</li>
                            <li>Your Subscribe & Save Items</li>
                            <li>Memberships & Subscriptions</li>
                            <li>Your Seller Account</li>
                            <li className='w-44'>Manage Your Content and Devices</li>
                            <li className='w-44'>Register for a free Business Account</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default SignInCard
