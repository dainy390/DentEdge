import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Link } from "react-router-dom";
const highlights = [
  'State-of-the-art dental technology',
  'Experienced team of specialists',
  'Painless treatment procedures',
  'Personalized care approach',
];

const WelcomeSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800&q=80"
                alt="Modern dental clinic interior"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-8 -right-4 md:right-8 bg-card p-6 rounded-2xl shadow-xl "
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">15+</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Years of</p>
                  <p className="text-muted-foreground text-sm">Excellence</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Welcome to Dentedge
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              The Best Dental Clinic in{' '}
              <span className="text-primary">Delhi NCR</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Dentedge Dental Clinic is a contemporary dental care center offering
              comprehensive treatment with a strong focus on odontology and dental
              implants. Located in the heart of Delhi at Connaught Place, we provide
              world-class dental services in a calm, comfortable, and patient-friendly
              environment.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Whether you need routine dental care, advanced implant procedures, or
              a complete smile makeover, our experienced dental professionals ensure
              the highest quality treatment using state-of-the-art technology.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-foreground text-sm font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            <Link
              to="/about-us"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all shadow-md hover:shadow-lg"
            >
              Learn More About Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
