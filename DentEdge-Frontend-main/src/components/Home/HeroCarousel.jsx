import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import HeroCarousel4 from '../../assets/HeroCarousel.webp'
import HeroCarousel1 from '../../assets/HeroCarousel1.webp'
import HeroCarousel2 from '../../assets/HeroCarousel2.webp'
import HeroCarousel3 from '../../assets/HeroCarouse3.webp'

const slides = [
  {
    id: 1,
    image:HeroCarousel4,
    title: "World-Class Dental Care",
    subtitle: "Experience excellence in dentistry at Delhi NCR's premier clinic",
    cta: "Book Appointment",
    ctaLink: "/booking",
  },
  {
    id: 2,
    image:HeroCarousel3,
    title: "Advanced Dental Implants",
    subtitle: "Restore your smile with cutting-edge implant technology",
    cta: "Learn More",
    ctaLink: "/dental-implants",
  },
  {
    id: 3,
    image:HeroCarousel2,
    title: "Smile Makeover Experts",
    subtitle: "Transform your confidence with our cosmetic dentistry solutions",
    cta: "View Services",
    ctaLink: "/smile",
  },
  {
    id: 4,
    image:HeroCarousel1,
    title: "Pain-Free Treatments",
    subtitle: "Modern techniques for comfortable dental procedures",
    cta: "Contact Us",
    ctaLink: "/contact-us",
  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrent(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section className="relative w-screen h-[70vh] md:h-[85vh] overflow-hidden ">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 "
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full  px-4 sm:px-6 lg:px-8 flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className=""
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {slides[current].title}
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                {slides[current].subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to={slides[current].ctaLink}
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  {slides[current].cta}
                </Link>
                <Link
                  to="/virtual-tour"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full  hover:bg-white/20 transition-all"
                >
                  Virtual Tour
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
     

     
      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "bg-primary w-8"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
