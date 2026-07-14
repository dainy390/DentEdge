import React from 'react';
import { Link } from 'react-router-dom';
import card1 from '../assets/HomeCard1.png';
import card2 from '../assets/HomeCard2.png';
import card3 from '../assets/HomeCard3.png';
import card4 from '../assets/HomeCard4.png';
const CardHomepage = () => {
  return (
    <div className="w-full py-16">
      <div className="mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* CARD 1 */}
        <div
          className="group  rounded-2xl p-8 flex flex-col items-center text-center
                        transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
        >
          <Link
            to="/dental-implants"
            className="font-bold text-lg mb-3 text-gray-800 hover:text-green transition-colors"
          >
            Dental Implants
          </Link>

          <img
            src={card1}
            alt="Dental Implants"
            className="w-20 h-20 object-contain mb-5 transition-transform duration-300 group-hover:scale-110"
          />

          <span className="text-sm text-gray-600 mb-6 leading-relaxed group-hover:text-gray-900">
            Dental implants are the most worthy remedy to your natural teeth.
            The most valuable blessing to mankind from modern dentistry.
          </span>

          <Link
            to="/dental-implants"
            className="mt-auto bg-green hover:bg-[#0c7f66] text-white px-8 py-3 rounded-full transition-colors"
          >
            Read More
          </Link>
        </div>

        {/* CARD 2 */}
        <div
          className="group  rounded-2xl p-8 flex flex-col items-center text-center
                        transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
        >
          <Link
            to="/smile"
            className="font-bold text-lg mb-3 text-gray-800 hover:text-green transition-colors"
          >
            Reshaping & Contouring
          </Link>

          <img
            src={card2}
            alt="Reshaping & Contouring"
            className="w-20 h-20 object-contain mb-5 transition-transform duration-300 group-hover:scale-110"
          />

          <span className="text-sm text-gray-600 mb-6 leading-relaxed group-hover:text-gray-900">
            Dental reshaping and contouring is a procedure to correct crooked,
            broken, and cracked teeth.
          </span>

          <Link
            to="/smile"
            className="mt-auto bg-green hover:bg-[#0c7f66] text-white px-8 py-3 rounded-full transition-colors"
          >
            Read More
          </Link>
        </div>

        {/* CARD 3 */}
        <div
          className="group  rounded-2xl p-8 flex flex-col items-center text-center
                        transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
        >
          <Link
            to="/root-canal"
            className="font-bold text-lg mb-3 text-gray-800 hover:text-green transition-colors"
          >
            Root Canal Treatment
          </Link>

          <img
            src={card3}
            alt="Root Canal Treatment"
            className="w-20 h-20 object-contain mb-5 transition-transform duration-300 group-hover:scale-110"
          />

          <span className="text-sm text-gray-600 mb-6 leading-relaxed group-hover:text-gray-900">
            Treatment for tooth pain includes cleaning the tooth and removing
            the infection causing the pain.
          </span>

          <Link
            to="/root-canal"
            className="mt-auto bg-green hover:bg-[#0c7f66] text-white px-8 py-3 rounded-full transition-colors"
          >
            Read More
          </Link>
        </div>

        {/* CARD 4 */}
        <div
          className="group  rounded-2xl p-8 flex flex-col items-center text-center
                        transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
        >
          <Link
            to="/teeth-whitening"
            className="font-bold text-lg mb-3 text-gray-800 hover:text-green transition-colors"
          >
            Tooth Whitening
          </Link>

          <img
            src={card4}
            alt="Tooth Whitening"
            className="w-20 h-20 object-contain mb-5 transition-transform duration-300 group-hover:scale-110"
          />

          <span className="text-sm text-gray-600 mb-6 leading-relaxed group-hover:text-gray-900">
            Tooth whitening is one of the most popular dental procedures and
            greatly enhances your smile.
          </span>

          <Link
            to="/teeth-whitening"
            className="mt-auto bg-green hover:bg-[#0c7f66] text-white px-8 py-3 rounded-full transition-colors"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CardHomepage;
