import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight, Building2, Stethoscope, Sparkles, Users } from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import SectionHeading from '../components/shared/SectionHeading';
import { Link } from "react-router-dom";

import { Dialog, DialogContent } from "../components/ui/Dialog";

const Facilities = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: Sparkles },
    { id: 'reception', label: 'Reception & Waiting', icon: Building2 },
    { id: 'treatment', label: 'Treatment Rooms', icon: Stethoscope },
    { id: 'equipment', label: 'Equipment', icon: Sparkles },
    { id: 'team', label: 'Our Team', icon: Users },
  ];

  const facilities = [
    {
      id: 1,
      category: 'reception',
      title: 'Modern Reception Area',
      description: 'Our welcoming reception area designed for your comfort',
      image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      category: 'reception',
      title: 'Comfortable Waiting Lounge',
      description: 'Relax in our spacious waiting area with modern amenities',
      image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      category: 'treatment',
      title: 'State-of-the-Art Treatment Room',
      description: 'Advanced dental chairs and equipment for precise treatments',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      category: 'treatment',
      title: 'Private Consultation Suite',
      description: 'Dedicated space for detailed consultations and treatment planning',
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      category: 'equipment',
      title: 'Digital X-Ray Technology',
      description: 'Low-radiation digital imaging for accurate diagnostics',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=600&fit=crop'
    },
    {
      id: 6,
      category: 'equipment',
      title: 'Sterilization Center',
      description: 'Hospital-grade sterilization ensuring complete safety',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&h=600&fit=crop'
    },
    {
      id: 7,
      category: 'treatment',
      title: 'Pediatric Dental Suite',
      description: 'Child-friendly environment designed to ease anxiety',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=600&fit=crop'
    },
    {
      id: 8,
      category: 'equipment',
      title: 'Advanced Dental Microscope',
      description: 'Precision magnification for complex procedures',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop'
    },
    {
      id: 9,
      category: 'team',
      title: 'Expert Dental Team',
      description: 'Our experienced professionals dedicated to your care',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=600&fit=crop'
    },
    {
      id: 10,
      category: 'team',
      title: 'Friendly Staff',
      description: 'Compassionate team members ensuring your comfort',
      image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=800&h=600&fit=crop'
    },
    {
      id: 11,
      category: 'treatment',
      title: 'Cosmetic Dentistry Suite',
      description: 'Specialized room for smile makeover procedures',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=600&fit=crop'
    },
    {
      id: 12,
      category: 'reception',
      title: 'Refreshment Station',
      description: 'Complimentary beverages while you wait',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop'
    }
  ];

  const filteredFacilities = selectedCategory === 'all'
    ? facilities
    : facilities.filter(f => f.category === selectedCategory);

  const currentIndex = selectedImage ? filteredFacilities.findIndex(f => f.id === selectedImage.id) : -1;

  const navigateImage = (direction) => {
    if (currentIndex === -1) return;
    const newIndex = direction === 'next'
      ? (currentIndex + 1) % filteredFacilities.length
      : (currentIndex - 1 + filteredFacilities.length) % filteredFacilities.length;
    setSelectedImage(filteredFacilities[newIndex]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  return (
    <div className="min-h-screen bg-background">

      <PageHero
        title="Our Facilities"
        subtitle="Experience our state-of-the-art dental clinic equipped with the latest technology and designed for your comfort and care."
      />

      {/* Category Filter */}
      <section className="py-12 px-6 bg-muted/30">
        <div className=" mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                    : 'bg-card text-foreground hover:bg-primary/10 hover:border-primary/50'
                  }`}
              >
                <category.icon className="w-4 h-4" />
                {category.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-16 px-6">
        <div className=" mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <SectionHeading>Explore Our Clinic</SectionHeading>
            <p className="text-muted-foreground mt-4 mx-auto">
              Click on any image to view it in full size. Use the filter buttons above to browse by category.
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredFacilities.map((facility) => (
                <motion.div
                  key={facility.id}
                  variants={itemVariants}
                  layout
                  onClick={() => setSelectedImage(facility)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg bg-card"
                >
                  {/* Image Container */}
                  <div className="aspect-[4/3] overflow-hidden">
                    <motion.img
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  {/* Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6"
                  >
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-white font-bold text-lg mb-2">{facility.title}</h3>
                      <p className="text-white/80 text-sm">{facility.description}</p>
                    </motion.div>

                    {/* Zoom Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-3 rounded-full"
                    >
                      <ZoomIn className="w-5 h-5 text-white" />
                    </motion.div>
                  </motion.div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground text-xs font-medium px-3 py-1 rounded-full capitalize">
                    {facility.category}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className=" w-[95vw] p-0 bg-black/95 border-none overflow-hidden">
          <AnimatePresence mode="wait">
            {selectedImage && (
              <motion.div
                key={selectedImage.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-2 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={() => navigateImage('prev')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={() => navigateImage('next')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>

                {/* Image */}
                <img
                  src={selectedImage.image.replace('w=800&h=600', 'w=1200&h=900')}
                  alt={selectedImage.title}
                  className="w-full max-h-[70vh] object-contain"
                />

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8">
                  <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-white text-2xl font-bold mb-2"
                  >
                    {selectedImage.title}
                  </motion.h3>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-white/80"
                  >
                    {selectedImage.description}
                  </motion.p>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4 text-white/60 text-sm"
                  >
                    {currentIndex + 1} of {filteredFacilities.length}
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/50">
        <div className=" mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionHeading>Why Our Facilities Stand Out</SectionHeading>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Latest Technology', desc: 'Digital X-rays, 3D imaging, and laser dentistry equipment', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop' },
              { title: 'Sterile Environment', desc: 'Hospital-grade sterilization protocols for your safety', image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=400&h=300&fit=crop' },
              { title: 'Patient Comfort', desc: 'Ergonomic chairs, entertainment systems, and amenities', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&h=500&fit=crop' },
              { title: 'Accessible Location', desc: 'Easy parking and wheelchair-accessible facilities', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=300&fit=crop' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="group bg-card  rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <motion.img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 px-6">
        <div className="   mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-xl bg-green/80"
          >
            <div className="flex items-center justify-center py-20 px-6">
              <div className="text-center text-white max-w-2xl">

                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-bold mb-4"
                >
                  Ready to Visit Us?
                </motion.h2>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-lg md:text-xl mb-8 opacity-90"
                >
                  Schedule a tour of our facilities or book your first appointment today.
                </motion.p>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <Link
                    to="/booking"
                    className="px-8 py-4 bg-white text-green font-bold rounded-full hover:bg-white/90 transition-colors shadow-lg"
                  >
                    Book Appointment
                  </Link>

                  <a
                    href="tel:+15551234567"
                    className="px-8 py-4 border border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors"
                  >
                    Call Us Now
                  </a>
                </motion.div>

              </div>
            </div>
          </motion.div>
        </div>
      </section>


    </div>
  );
};

export default Facilities;
