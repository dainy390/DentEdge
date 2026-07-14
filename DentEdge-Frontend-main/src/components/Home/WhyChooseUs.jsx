import { motion } from 'framer-motion';
import {
  MapPin,
  Stethoscope,
  ShieldCheck,
  Users,
  CreditCard,
  FileText,
  Heart,
  Clock,
  Sparkles,
  Headphones,
} from 'lucide-react';
import CountUp from 'react-countup';
import { useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import image from '../../assets/HeroCarousel.webp';

const reasons = [
  { icon: MapPin, text: 'Centrally located at Connaught Place' },
  { icon: Stethoscope, text: 'High-end technology & cutting-edge equipment' },
  { icon: ShieldCheck, text: 'Strict hygiene & sterilization procedures' },
  { icon: Users, text: 'Team of highly-trained specialists' },
  { icon: CreditCard, text: 'Flexible payment options' },
  { icon: FileText, text: 'Transparent procedures & billing' },
  { icon: Heart, text: 'Emphasis on preventive dental care' },
  { icon: Clock, text: '24-Hour emergency appointments' },
  { icon: Sparkles, text: 'Painless treatments' },
  { icon: Headphones, text: 'Superb customer service' },
];

const WhyChooseUs = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });
  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className=" mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-primary font-semibold text-3xl uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight">
              What Makes Us Different
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-accent transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <reason.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground text-sm font-medium leading-relaxed pt-2">
                    {reason.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={image}
                alt="Dental professionals at work"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="absolute -bottom-8 -left-4 md:left-8 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl"
            >
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <p ref={ref} className="text-3xl font-bold">
                    {' '}
                    {inView && (
                      <CountUp
                        end={10}
                        duration={3.2}
                        easingFn={(t, b, c, d) => {
                          t /= d;
                          return c * (1 - Math.pow(1 - t, 3)) + b;
                        }}
                      />
                    )}
                    K+
                  </p>
                  <p className="text-sm opacity-90">Happy Patients</p>
                </div>
                <div>
                  <p ref={ref} className="text-3xl font-bold">
                    {' '}
                    {inView && (
                      <CountUp
                        end={20}
                        duration={4.2}
                        delay={0.2}
                        easingFn={(t, b, c, d) => {
                          t /= d;
                          return c * (1 - Math.pow(1 - t, 3)) + b;
                        }}
                      />
                    )}
                    K+
                  </p>
                  <p className="text-sm opacity-90">Expert Dentists</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
