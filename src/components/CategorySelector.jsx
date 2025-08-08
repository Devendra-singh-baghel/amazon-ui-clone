import React from "react";
import { assets } from "../assets/assets";

function CategorySelector({ selectedCategory, setSelectedCategory, categories }) {
  return (
    <div className='relative w-full h-full focus-within:ring-2 focus-within:ring-amber-500 rounded-l'>

      {/* Visible Layer (Selected Text & Icon) */}
      <div className='w-full h-full flex items-center justify-between bg-gray-100 border border-gray-300 rounded-l px-2 text-sm font-medium text-gray-600 cursor-pointer hover:bg-gray-200'>

        {/* Selected Label */}
        <span className='pointer-events-none text-xs truncate'>
          {selectedCategory === "All" ? "All" : selectedCategory}
        </span>

        {/* Icon */}
        <span className='pointer-events-none'>
          <img src={assets.drop_down} alt="dropdown" className='size-4 opacity-60' />
        </span>
      </div>

      {/* Hidden Select */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className='appearance-none absolute top-0 left-0 w-full h-full cursor-pointer opacity-0 z-10'
      >
        {categories.map((item, index) => (
          <option
            key={index}
            value={item.value}
            className="text-black pl-3"
          >
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategorySelector;
