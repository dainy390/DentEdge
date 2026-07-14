import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import service1 from '../../assets/services1.webp'
import service2 from '../../assets/services2.webp'
import service3 from '../../assets/services3.webp'
import service4 from '../../assets/services4.webp'

const services = [
  {
    id: 1,
    title: 'Dental Implants',
    description: 'Dental implants are the most worthy remedy to your natural teeth. The most valuable blessing from modern dentistry.',
    image: service1,
    link: '/dental-implants',
  },
  {
    id: 2,
    title: 'Smile Makeover',
    description: 'Transform your smile with our comprehensive cosmetic dentistry solutions tailored to your needs.',
    image: service2,
    link: '/smile',
  },
  {
    id: 3,
    title: 'Root Canal Treatment',
    description: 'Pain-free root canal procedures using advanced technology to save your natural teeth.',
    image: service3,
    link: '/root-canal',
  },
  {
    id: 4,
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, more confident smile in just one visit.',
    image:service4,
    link: '/teeth-whitening',
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 md:py-28 bg-secondary/50">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center  mx-auto mb-16"
        >
          <span className="inline-block text-primary font-semibold text-4xl uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Comprehensive Dental Care
          </h2>
          <p className="text-muted-foreground text-lg">
            From preventive care to advanced treatments, we offer a complete range
            of dental services to meet all your oral health needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                to={service.link}
                className="group block bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full "
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#0cb085] text-primary font-semibold rounded-full hover:bg-[#0cb085] hover:text-white transition-all"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
