import React from 'react';

function MultiImageCard({ heading, items, linkText }) {
    return (
        <div className='flex flex-col shadow-md max-w-88 w-full h-[420px] bg-white'>
            <h2 className='text-xl font-bold px-5 pt-5'>{heading}</h2>

            <div className='grid grid-cols-2 grid-rows-2 gap-3 px-5 py-3'>
                {items.map((item, index) => (
                    <div key={index} className='cursor-pointer'>
                        <img src={item.image} alt={item.label} className='h-[102px] w-[164px]' />
                        <p className='text-xs mb-4 py-0.5'>{item.label}</p>
                    </div>
                ))}
            </div>

            <span className='text-xs text-[#2162a1] hover:text-gray-800 font-medium px-5 py-2 cursor-pointer'>
                {linkText}
            </span>
        </div>
    );
}

export default MultiImageCard;
