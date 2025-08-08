import React, { useState } from 'react';
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";

const MultiItemCarousel = ({ heading, images, linkText, visibleCount = 7, className }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const totalSlides = Math.ceil(images.length / visibleCount);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
    };

    const start = currentIndex * visibleCount;
    const end = start + visibleCount;

    return (
        <div className="relative w-full mx-auto px-2.5 bg-white p-6">
            <div className='flex'>
                <h2 className='text-xl font-bold px-5'>{heading}</h2>
                <span className='text-sm text-[#2162a1] hover:text-gray-800 font-medium py-1 cursor-pointer'>
                    {linkText}
                </span>
            </div>
            <div className="overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {images.map((image, index) => (
                        <div key={index} className={`flex-shrink-0 p-2 cursor-pointer ${className}`}>
                            <img src={image} alt={`Slide ${index}`} className="object-cover" />
                        </div>
                    ))}
                </div>
            </div>

            <button
                className={`absolute top-1/2 left-0 transform -translate-y-1/2 text-gray-800 bg-white px-1 py-6 z-10 shadow-[1px_1px_1px_rgba(0,0,0,0.5)] cursor-pointer ${currentIndex === 0 ? 'opacity-40 cursor-not-allowed' : ''}`}
                onClick={prevSlide}
                disabled={currentIndex === 0}
            >
                <MdNavigateBefore className='size-10 ml-3 opacity-70' />
            </button>
            <button
                className={`absolute top-1/2 right-0 transform -translate-y-1/2 text-gray-800 bg-white px-1 py-6 z-10 shadow-[0px_1px_1px_rgba(0,0,0,0.5)] cursor-pointer ${currentIndex === totalSlides - 1 ? 'opacity-20 cursor-not-allowed' : ''}`}
                onClick={nextSlide}
                disabled={currentIndex === totalSlides - 1}
            >
                <MdNavigateNext className='size-10 mr-3 opacity-70' />
            </button>
        </div>
    );
};

export default MultiItemCarousel;
