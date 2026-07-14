import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import PageHero from '../components/shared/PageHero';
import {
  ShieldCheck,
  Sparkles,
  Smile,
  Wallet,
  ClipboardCheck,
  FileText,
  Stethoscope,
  HeartHandshake,
  Zap,
  ScanLine,
  Cpu,
} from 'lucide-react';
import image from '../assets/services2.webp';
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};


const steps = [
  {
    title: 'Diagnosis',
    description:
      'Comprehensive oral examination using digital scans and clinical evaluation.',
    icon: ClipboardCheck,
  },
  {
    title: 'Personalized Plan',
    description:
      'A tailored treatment roadmap designed around your oral health goals.',
    icon: FileText,
  },
  {
    title: 'Advanced Procedure',
    description:
      'Modern, minimally invasive procedures ensuring precision and comfort.',
    icon: Stethoscope,
  },
  {
    title: 'Aftercare & Follow-up',
    description:
      'Post-treatment monitoring and guidance to ensure long-term success.',
    icon: HeartHandshake,
  },
  {
    title: 'Healthy Smile',
    description:
      'Sustained oral health with maintenance plans and regular checkups.',
    icon: Smile,
  },
];
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const services = [
  {
    id: 1,
    title: 'Dental Implants',
    description:
      'Permanent tooth replacement solutions that look, feel, and function like natural teeth.',
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80',
    link: '/dental-implants',
  },
  {
    id: 2,
    title: 'Root Canal Treatment',
    description:
      'Advanced pain-free endodontic procedures to save infected teeth.',
    image:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80',
    link: '/root-canal',
  },
  {
    id: 3,
    title: 'Smile Makeover',
    description:
      'Complete cosmetic smile transformations using veneers and modern techniques.',
    image:
      'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=80',
    link: '/smile',
  },
  {
    id: 4,
    title: 'Teeth Whitening',
    description:
      'Professional-grade whitening for visibly brighter teeth in one session.',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80',
    link: '/teeth-whitening',
  },
  {
    id: 5,
    title: 'Braces & Orthodontics',
    description:
      'Modern braces and clear aligners with personalized treatment plans.',
    image:
      'https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=800&q=80',
    link: '/braces',
  },
  {
    id: 6,
    title: 'Advanced Gum Treatment',
    description: 'Laser-assisted periodontal care for long-term gum health.',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    link: '/advanced-gum-treatment',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};
const techList = [
  { label: 'Laser Dentistry', icon: Zap },
  { label: 'Digital X-rays (Low Radiation)', icon: ScanLine },
  { label: 'CAD / CAM Crowns', icon: Cpu },
  { label: 'International Sterilization Standards', icon: ShieldCheck },
];
const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <PageHero
        title="Comprehensive Dental Care in Delhi NCR"
        subtitle="From preventive care to advanced dental treatments, we provide complete solutions for healthy, confident smiles."
      />

      {/* SERVICES GRID */}
      <section className="py-24 px-4">
        <div className=" mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-20"
          >
            <span className="text-primary font-semibold tracking-widest text-sm uppercase">
              Our Services
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Dental Solutions Designed for You
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full" />
          </motion.div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={service.link}
                  className="group block bg-card rounded-3xl overflow-hidden 
                             hover:shadow-2xl transition-all duration-300"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-7">
                    <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-primary font-semibold">
                      Learn More{' '}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 px-4 bg-green">
        <div className=" mx-auto text-center">
          <h2 className="text-4xl font-bold mb-16 text-white">
            Why Patients Choose Us
          </h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                title: '15+ Years Experience',
                desc: 'Proven clinical excellence with long-term patient trust.',
                icon: ShieldCheck,
                span: '',
              },
              {
                title: 'Advanced Technology',
                desc: 'Laser dentistry, digital scans, precision treatments.',
                icon: Sparkles,
                span: '',
              },
              {
                title: 'Pain-Free Care',
                desc: 'Comfort-first approach for stress-free visits.',
                icon: Smile,
                span: '',
              },
              {
                title: 'Transparent Pricing',
                desc: 'Clear plans with no hidden costs or surprises.',
                icon: Wallet,
                span: '',
              },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1 }}
                  className={`group relative overflow-hidden rounded-3xl 
                    bg-card  p-8 transition-all duration-300
                    hover:bg-primary/40 hover:shadow-2xl ${item.span}`}
                >
                  {/* Animated Gradient Glow */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r
                     from-primary/30 via-white/20 to-primary/30
                     bg-[length:200%_200%] opacity-0"
                  />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full items-center">
                    {/* Icon */}
                    <div
                      className="mb-6 flex h-14 w-14 items-center justify-center
                       rounded-2xl bg-primary text-primary-foreground
                       shadow-lg transition-transform 
                       group-hover:scale-110"
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    {/* Text */}
                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* timeline */}
   

      {/* TECHNOLOGY */}
      <section className="py-24 px-4 bg-muted/40 overflow-hidden">
        <div className=" mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Advanced Technology.
              <br />
              Safer Care.
            </h2>

            <p className="text-muted-foreground mb-8 ">
              We use globally trusted dental technology to deliver unmatched
              precision, enhanced safety, and faster recovery for every patient.
            </p>

            <ul className="space-y-4">
              {techList.map((item, i) => {
                const Icon = item.icon;

                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    whileHover={{ scale: 1.05 }}
                    className="
                flex items-center gap-4 p-4 rounded-xl
                bg-background shadow-sm
                hover:bg-primary/10 transition
              "
                  >
                    <div
                      className="
                h-10 w-10 rounded-full flex items-center justify-center
                bg-primary text-primary-foreground
              "
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="font-medium">{item.label}</span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Animated Glow */}
            <motion.div
              animate={{
                opacity: [0.4, 0.7, 0.4],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="
          absolute inset-0 rounded-3xl
          bg-gradient-to-br from-primary/30 via-primary/10 to-transparent
          blur-2xl
        "
            />

            {/* Tech Panel */}
            <div
              className="
    relative h-80 rounded-3xl overflow-hidden
    shadow-xl
    flex items-center justify-center
    bg-background
  "
            >
              {/* Image */}
              <img
                src={image}
                alt="Advanced Dental Technology"
                className="
      absolute inset-0 h-full w-full
      object-cover
      scale-105
    "
              />

              {/* Overlay */}
              <div
                className="
      absolute inset-0
      bg-gradient-to-br
      from-black/40 via-black/20 to-transparent
    "
              />

              {/* Caption */}
              <span
                className="
      relative z-10
      text-white font-semibold tracking-wide
      text-lg
      px-6 text-center
    "
              >
                Precision-Driven Dental Technology
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-primary text-white text-center px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Smile?
        </h2>
        <p className="text-lg text-white/90 mb-10 mx-auto">
          Book a consultation today and get a personalized dental care plan.
        </p>
        <Link
          to="/contact-us"
          className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5
                     rounded-full font-bold text-lg hover:scale-105 transition"
        >
          Book Appointment <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
};

export default Services;
