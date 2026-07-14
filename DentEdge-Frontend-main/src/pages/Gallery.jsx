import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, Camera } from 'lucide-react';
import { Dialog, DialogContent } from '../components/ui/Dialog';
import PageHero from '../components/shared/PageHero';
import SectionHeading from '../components/shared/SectionHeading';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ['All', 'Smile Makeovers', 'Treatments', 'Clinic', 'Team', 'Events'];

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&h=600&fit=crop',
      category: 'Treatments',
      title: 'Advanced Dental Procedure',
      description: 'State-of-the-art treatment in progress',
    },
    {
      src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=600&fit=crop',
      category: 'Smile Makeovers',
      title: 'Beautiful Smile Transformation',
      description: 'Complete smile makeover result',
    },
    {
      src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop',
      category: 'Clinic',
      title: 'Modern Treatment Room',
      description: 'Equipped with latest technology',
    },
    {
      src: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=600&fit=crop',
      category: 'Team',
      title: 'Dr. Rajesh Kumar',
      description: 'Chief Dental Surgeon',
    },
    {
      src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=600&fit=crop',
      category: 'Clinic',
      title: 'Consultation Area',
      description: 'Comfortable patient consultation space',
    },
    {
      src: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=600&fit=crop',
      category: 'Treatments',
      title: 'Dental Implant Surgery',
      description: 'Precision implant placement',
    },
    {
      src: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&h=600&fit=crop',
      category: 'Team',
      title: 'Dr. Priya Sharma',
      description: 'Senior Cosmetic Dentist',
    },
    {
      src: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&h=600&fit=crop',
      category: 'Smile Makeovers',
      title: 'Teeth Whitening Results',
      description: 'Professional whitening outcome',
    },
    {
      src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=600&fit=crop',
      category: 'Clinic',
      title: 'Reception Area',
      description: 'Welcoming entrance lobby',
    },
    {
      src: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&h=600&fit=crop',
      category: 'Team',
      title: 'Dr. Amit Patel',
      description: 'Orthodontic Specialist',
    },
    {
      src: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&h=600&fit=crop',
      category: 'Treatments',
      title: 'Orthodontic Treatment',
      description: 'Braces adjustment session',
    },
    {
      src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop',
      category: 'Clinic',
      title: 'Sterilization Unit',
      description: 'Advanced sterilization equipment',
    },
    {
      src: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=600&fit=crop',
      category: 'Team',
      title: 'Dr. Sneha Reddy',
      description: 'Pediatric Dental Specialist',
    },
    {
      src: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?w=800&h=600&fit=crop',
      category: 'Smile Makeovers',
      title: 'Veneer Application',
      description: 'Porcelain veneer transformation',
    },
    {
      src: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?w=800&h=600&fit=crop',
      category: 'Events',
      title: 'Community Health Camp',
      description: 'Free dental checkup drive',
    },
    {
      src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
      category: 'Events',
      title: 'Dental Awareness Program',
      description: 'School outreach initiative',
    },
  ];

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const navigateLightbox = (direction) => {
    if (direction === 'prev') {
      setCurrentImageIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
    } else {
      setCurrentImageIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') navigateLightbox('prev');
    if (e.key === 'ArrowRight') navigateLightbox('next');
    if (e.key === 'Escape') setLightboxOpen(false);
  };

  return (
    <div className="min-h-screen bg-background" onKeyDown={handleKeyDown} tabIndex={0}>

      <PageHero
        title="Our Gallery"
        subtitle="Explore our clinic, meet our team, and see the beautiful smile transformations we've created"
      />

      {/* Category Filters */}
      <section className="py-12 bg-muted">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-card text-foreground hover:bg-accent '
                  }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>
      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto px-6 lg:px-10">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <SectionHeading className="mb-3">
              {activeCategory === 'All' ? 'Complete Gallery' : activeCategory}
            </SectionHeading>

            <p className="text-muted-foreground text-lg">
              {filteredImages.length} {filteredImages.length === 1 ? 'image' : 'images'} in this collection
            </p>
          </motion.div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={`${image.src}-${index}`}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  onClick={() => openLightbox(index)}
                  className={`
              group relative overflow-hidden rounded-3xl cursor-pointer
              ${index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}
              aspect-[4/3] lg:aspect-auto
              shadow-lg hover:shadow-2xl transition-all duration-500
            `}
                >

                  {/* Image */}
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Soft Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">

                    <span className="inline-block mb-3 px-3 py-1 bg-white/10 backdrop-blur-md text-white text-xs font-medium rounded-full tracking-wide uppercase">
                      {image.category}
                    </span>

                    <h3 className="text-white text-xl font-semibold leading-snug">
                      {image.title}
                    </h3>

                    <p className="text-white/80 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {image.description}
                    </p>

                  </div>

                  {/* Subtle Zoom Icon */}
                  <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
              <p className="text-muted-foreground text-lg">
                No images in this category yet.
              </p>
            </motion.div>
          )}

        </div>
      </section>



      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="w-[95vw] p-0 bg-black/95 border-none overflow-hidden">
          <AnimatePresence mode="wait">
            {filteredImages[currentImageIndex] && (
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >

                {/* Close Button */}
                <button
                  onClick={() => setLightboxOpen(false)}
                  className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-2 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox('prev');
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox('next');
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>

                {/* Image Wrapper */}
                {/* Image Wrapper */}
                <div className="relative w-full h-[80vh] flex items-center justify-center">

                  <img
                    src={filteredImages[currentImageIndex].src}
                    alt={filteredImages[currentImageIndex].title}
                    className="max-h-full max-w-full object-contain"
                  />

                  {/* Gradient Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />

                  {/* Caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-10">

                    <span className="inline-block px-3 py-1 bg-white/10 text-white text-xs font-medium rounded-full mb-3 backdrop-blur-sm">
                      {filteredImages[currentImageIndex].category}
                    </span>

                    <h3 className="text-white text-2xl font-bold mb-2">
                      {filteredImages[currentImageIndex].title}
                    </h3>

                    <p className="text-white/80">
                      {filteredImages[currentImageIndex].description}
                    </p>

                    <div className="mt-4 text-white/60 text-sm">
                      {currentImageIndex + 1} of {filteredImages.length}
                    </div>

                  </div>

                </div>


              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>


      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready for Your Transformation?
            </h2>
            <p className="text-primary-foreground/90 mb-8  mx-auto">
              Join thousands of happy patients who have transformed their smiles with us.
              Book your consultation today.
            </p>
            <motion.a
              href="/booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-8 py-4 bg-card text-foreground font-semibold rounded-full hover:bg-accent transition-colors shadow-lg"
            >
              Book Your Consultation
            </motion.a>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Gallery;
