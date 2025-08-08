import React from 'react'
import { LuMenu } from "react-icons/lu";
import { assets } from '../assets/assets';
import { useModal } from '../context/ModalContext';

function MenuBar() {

  const { openPrimeCard, closePrimeCard, isSidebarOpen, toggleSidebar, openSidebar } = useModal();

  return (
    <div className='flex justify-between text-sm h-10 relative w-full bg-[#232f3e] text-white'>
      <div className='flex pl-4 cursor-pointer mt-0.5'>
        <div
          className='flex items-center h-9 gap-0.5 mr-4 font-bold px-0.5 hover:outline'
          onClick={openSidebar}
        >
          <LuMenu className='size-6' />
          <span>All</span>
        </div>
        <div>
          <ul className='flex gap-[15px] list-none cursor-pointer'>
            <li className='px-0.5 py-2 hover:outline'>MX Player</li>
            <li className='px-0.5 py-2 hover:outline'>Sell</li>
            <li className='px-0.5 py-2 hover:outline'>Bestsellers</li>
            <li className='px-0.5 py-2 hover:outline'>Today's Deals</li>
            <li className='px-0.5 py-2 hover:outline'>Mobiles</li>
            <li className='px-0.5 py-2 hover:outline'>Customer Service</li>
            <li className='px-0.5 py-2 hover:outline'
              onMouseEnter={openPrimeCard}
              onMouseLeave={closePrimeCard}
            >
              <div
                className='flex gap-0.5 items-center justify-center'

              >
                <span>Prime</span>
                <img
                  src={assets.drop_down}
                  alt="Dropdown icon"
                  className='size-4 invert opacity-70'
                />
              </div>
            </li>
            <li className='px-0.5 py-2 hover:outline'>Fashion</li>
            <li className='px-0.5 py-2 hover:outline'>New Releases</li>
            <li className='px-0.5 py-2 hover:outline'>Electronics</li>
            <li className='px-0.5 py-2 hover:outline'>Home & Kitchen</li>
            <li className='px-0.5 py-2 hover:outline'>Amazon Pay</li>
            <li className='px-0.5 py-2 hover:outline'>Computers</li>
            <li className='px-0.5 py-2 hover:outline'>Beauty & Personal Care</li>
            <li className='px-0.5 py-2 hover:outline'>Books</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default MenuBar
