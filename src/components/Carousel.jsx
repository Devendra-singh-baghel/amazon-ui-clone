import React, { useState, useEffect } from 'react';
import { GrNext, GrPrevious } from "react-icons/gr";

const Carousel = ({ images, autoSlide = true, autoSlideInterval = 3000 }) => {

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (autoSlide) {
            const slideInterval = setInterval(() => {
                setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
            }, autoSlideInterval);
            return () => clearInterval(slideInterval);
        }
    }, [autoSlide, autoSlideInterval, images.length]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    return (
        <div className="relative max-w-screen w-full mx-auto px-2.5">
            <div className="overflow-hidden relative h-screen">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-transform transform ${index === currentIndex ? 'translate-x-0' : 'translate-x-full'
                            }`}
                    >
                        <img src={image} alt={`Slide ${index}`} className="object-cover cursor-pointer" />
                    </div>
                ))}
            </div>
            <button
                className="absolute top-1/6 left-6 transform -translate-y-1/2 text-white p-2 cursor-pointer"
                onClick={prevSlide}
            >
                <GrPrevious className='size-10 opacity-70 carousel-prev' />
            </button>
            <button
                className="absolute top-1/6 right-6 transform -translate-y-1/2 text-white p-2 cursor-pointer"
                onClick={nextSlide}
            >
                <GrNext className='size-10 opacity-70 carousel-next' />
            </button>
        </div>
    );
};

export default Carousel;

