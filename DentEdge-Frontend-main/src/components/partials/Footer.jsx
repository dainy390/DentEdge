import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png"

const Footer = () => {
  const [clinicOpen, setClinicOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <footer className="bg-gray-100 text-gray-800 py-6">
      <div className=" mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
        {/* About */}
        <div className="pr-6 border-r border-gray-300">
          <img src={logo} className="h-20"/>
          <p className="text-sm leading-relaxed">
            Best Dental Clinic in Delhi NCR offering comprehensive dental care
            with modern technology and experienced professionals.
          </p>
        </div>

        {/* Quick Links */}
        <div className="pr-6 border-r border-gray-300">
          <h1 className="font-bold text-lg mb-4">Quick Links</h1>
          <ul className="space-y-2">
            <li>
              <Link
                to="/about-us"
                className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
              >
                About Us
              </Link>
            </li>

            {/* THE CLINIC Dropdown */}
            <li>
              <div
                className="flex items-center justify-between cursor-pointer  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300"
                onClick={() => setClinicOpen(!clinicOpen)}
              >
                <span>The Clinic</span>
                <i
                  className={`ri-add-line transition-transform duration-200 ${
                    clinicOpen ? "rotate-45" : ""
                  }`}
                ></i>
              </div>
              {clinicOpen && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <Link
                      to="/facilities"
                      className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
                    >
                      FACILITIES
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/gallery"
                      className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
                    >
                      GALLERY
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/faq"
                      className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
                    >
                      FAQ
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            {/* SERVICES Dropdown */}
            <li>
              <div
                className="flex items-center justify-between cursor-pointer  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                <span>Services</span>
                <i
                  className={`ri-add-line transition-transform duration-200 ${
                    servicesOpen ? "rotate-45" : ""
                  }`}
                ></i>
              </div>
              {servicesOpen && (
                <ul className="ml-4 mt-2 space-y-1">
                  <li>
                    <Link
                      to="/dental-implants"
                      className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
                    >
                      Dental Implants
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/root-canal"
                      className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
                    >
                      Root Canal Treatment
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/teeth-whitening"
                      className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
                    >
                      Teeth Whitening
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/smile"
                      className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
                    >
                      Reshaping & Contouring
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link
                to="/blog"
                className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
              >
                Blog
              </Link>
            </li>

            <li>
              <Link
                to="/tourisim"
                className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
              >
                Dental Tourism
              </Link>
            </li>
          </ul>
        </div>

        {/* Our Services */}
        <div className="pr-6 border-r border-gray-300">
          <h1 className="font-bold text-lg mb-4">Our Services</h1>
          <ul className="space-y-2">
            <li>
              <Link
                to="/dental-implants"
                className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
              >
                Dental Implants
              </Link>
            </li>
            <li>
              <Link
                to="/root-canal"
                className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
              >
                Root Canal Treatment
              </Link>
            </li>
            <li>
              <Link
                to="/teeth-whitening"
                className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
              >
                Teeth Whitening
              </Link>
            </li>
            <li>
              <Link
                to="/smile"
                className="block text-sm  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105"
              >
                Reshaping & Contouring
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h1 className="font-bold text-lg mb-4">Contact Us</h1>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105">
              <i className="ri-map-pin-line"></i> Connaught Place, Delhi NCR,
              India
            </li>
            <li className="flex items-center gap-2  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105">
              <i className="ri-phone-line"></i> 7840048855
            </li>
            <li className="flex items-center gap-2  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105">
              <i className="ri-phone-line"></i> 9968763181
            </li>
            <li className="flex items-center gap-2  hover:text-green hover:font-bold px-2 py-1 rounded transition-all duration-300 hover:scale-105">
              <i className="ri-mail-line"></i> info@dentage.com
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10  text-center text-sm text-gray-600 border-gray-300 pt-4">
        © 2025 Dentage. All rights reserved. | Most Trusted Dental Care
      </div>
    </footer>
  );
};

export default Footer;
