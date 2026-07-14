import { motion } from 'framer-motion';

const TestimonialCard = ({ initials, name, role, rating, text, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group bg-card rounded-2xl shadow-sm  p-6 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
          {initials}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-card-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
      
      {/* Rating */}
      <div className="text-primary mb-3 text-lg tracking-wider">
        {rating}
      </div>
      
      {/* Text */}
      <p className="text-muted-foreground leading-relaxed text-sm flex-1">
        "{text}"
      </p>
    </motion.div>
  );
};

export default TestimonialCard;
    