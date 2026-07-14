import { motion } from 'framer-motion';

const HighlightBox = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`bg-accent border-l-4 border-green p-8 rounded-xl ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default HighlightBox;
