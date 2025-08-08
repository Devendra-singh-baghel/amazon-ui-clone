import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { HiOutlineSearch } from "react-icons/hi";
import { CategorySelector, MenuBar } from './componentsExport';
import { useModal } from '../context/ModalContext';

function Navbar() {

  const [cartItems, setCartItems] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { openSigninModal, closeSigninModal } = useModal();

  const categories = [
    { label: "All Categories", value: "All" },
    ...[
      "Alexa Skills",
      "Amazon Devices",
      "Amazon Fashion",
      "Amazon Pharmacy",
      "Appliances",
      "Apps & Games",
      "Audible Audiobooks",
      "Baby",
      "Beauty",
      "Books",
      "Car & Moterbike",
      "Clothing & Accessories",
      "Collectibles",
      "Computers & Accessories",
      "Deals"
    ].map(item => ({ label: item, value: item }))
  ];

  return (
    <nav>

      <div className='bg-[#131921] text-white flex justify-around items-center px-2 py-'>

        <div className='flex gap-2'>
          {/* logo */}
          <div className='flex gap-0.5 hover:outline px-1 py-3'>
            <img
              src={assets.amazon_logo}
              alt="logo"
              className='w-24'
            />
            <span className='text-sm mt-0.5'>.in</span>
          </div>

          {/* locotaion */}
          <div className='flex justify-center items-center mr-3 hover:outline px-1 py-3'>
            <img src={assets.location} alt="location" className='size-4.5 mt-1.5 mr-0.5 invert' />
            <div className='flex flex-col leading-none'>
              <span className='text-xs text-gray-300 font-medium leading-none'>Delivering to Indoor 450221</span>
              <span className='font-bold text-sm leading-none'>Update Location</span>
            </div>
          </div>
        </div>

        {/* search bar */}
        <div className='w-[770px] relative px-1'>
          <div className='absolute -left-3 top-0 w-13 h-full'>
            <CategorySelector
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categories={categories}
            />
          </div>

          <input
            type="search"
            name=""
            id=""
            placeholder='Search Amazon.in'
            className='border border-white bg-white w-full px-11 py-2
             rounded-r outline-none text-black font-medium'
          />
          <div className='absolute right-0 top-0 bg-amber-400 h-full w-11 flex items-center justify-center rounded-r'>
            <HiOutlineSearch className='invert size-6' />
          </div>
        </div>

        <div className='flex justify-center items-center gap-5'>
          {/* language */}
          <div className='flex justify-center items-center mt-3 cursor-pointer relative'>
            <div className='flex justify-center items-center gap-1 hover:outline py-3 px-0.5'>
              <img src={assets.indian_flag} alt="flag" className='h-5.5 w-5' />
              <span className='font-bold text-sm leading-none'>EN</span>
            </div>
            <img src={assets.drop_down} alt="drop_down" className='size-4 invert opacity-70 absolute -right-3' />
          </div>

          {/* sign in */}
          <div
            className='leading-none cursor-pointer'
            onMouseEnter={openSigninModal}
            onMouseLeave={closeSigninModal}
          >
            <div className='flex items-center leading-none relative'>
              <div className='flex flex-col hover:outline px-1 py-3'>
                <span className='text-xs leading-none'>Hello, Sign in</span>
                <span className='font-bold text-sm leading-none'>Account & Lists</span>
              </div>
              <img src={assets.drop_down} alt="drop_down" className='size-4 mt-3 invert opacity-70 absolute -right-3' />
            </div>
          </div>

          {/* return & order */}
          <div className='flex flex-col leading-none cursor-pointer hover:outline px-1 py-3'>
            <span className='text-xs leading-none'>Returns</span>
            <span className='font-bold text-sm leading-none'>& Orders</span>
          </div>

          {/* shopping cart */}
          <div className='flex font-bold'>
            <div className='relative'>
              <img
                src={assets.shopping_cart}
                alt="cart"
                className='invert size-8'
              />
              <span className='absolute bottom-4 right-2.5 text-amber-600'>{cartItems}</span>
            </div>
            <span className='mt-3 text-sm'>Cart</span>
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Navbar
