import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquareQuote, Video, Lightbulb, CalendarCheck, ArrowRight } from 'lucide-react';

const quickLinks = [
  {
    id: 1,
    title: 'Testimonials',
    description: 'Read what our patients say about their experience with us.',
    icon: MessageSquareQuote,
    link: '/testimonials',
    cta: 'Read More',
  },
  {
    id: 2,
    title: 'Virtual Tour',
    description: 'Take a 360° tour of our state-of-the-art dental facility.',
    icon: Video,
    link: '/virtual-tour',
    cta: 'Start Tour',
  },
  {
    id: 3,
    title: 'Dental Tips',
    description: 'Expert tips for maintaining healthy teeth and gums.',
    icon: Lightbulb,
    link: '/tips',
    cta: 'Learn More',
  },
  {
    id: 4,
    title: 'Book Online',
    description: 'Schedule your appointment online in just a few clicks.',
    icon: CalendarCheck,
    link: '/booking',
    cta: 'Book Now',
  },
];

const QuickLinksSection = () => {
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
          <span className="inline-block text-primary font-semibold text-3xl uppercase tracking-wider mb-4">
            Quick Access
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Explore More
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about us and our services, all in one place.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {quickLinks.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                to={item.link}
                className="group block bg-card p-8 rounded-2xl hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-300 h-full text-center"
              >
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* CTA */}
                <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm">
                  {item.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinksSection;
