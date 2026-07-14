import React, { useState, useEffect } from 'react';

import banner1 from '../assets/sliderCarousel1.png';
import banner2 from '../assets/sliderCarousel2.jpg';
import banner3 from '../assets/sliderCarousel3.png';
import banner4 from '../assets/sliderCarousel4.jpg';
import banner5 from '../assets/sliderCarousel5.jpg';

const SliderCarousel = () => {
  const banners = [banner1, banner2, banner3, banner4, banner5];
  const [current, setCurrent] = useState(0);
  const nextSlide = () => setCurrent(prev => (prev + 1) % banners.length);

  const prevSlide = () =>
    setCurrent(prev => (prev - 1 + banners.length) % banners.length);
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    console.log('Banners loaded:', banners);
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div key={index} className="w-full h-full shrink-0">
            <img
              src={banner}
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* LEFT ARROW */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-6 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow transition"
      >
        <i className="ri-arrow-left-s-line text-3xl"></i>
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-6 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow transition"
      >
        <i className="ri-arrow-right-s-line text-3xl"></i>
      </button>

      {/* DOT INDICATORS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition ${
              current === i ? 'bg-green scale-125' : 'bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default SliderCarousel;
