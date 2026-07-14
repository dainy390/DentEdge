import { motion } from 'framer-motion';

const SectionHeading = ({ children, className = '' }) => {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`text-2xl md:text-3xl font-semibold text-foreground ${className}`}
    >
      {children}
    </motion.h2>
  );
};

export default SectionHeading;
