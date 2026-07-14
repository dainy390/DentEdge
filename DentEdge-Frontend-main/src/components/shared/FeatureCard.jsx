import { motion } from 'framer-motion';

const FeatureCard = ({ title, description, index = 0, icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-2xl shadow-sm  p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
          <span className="text-primary text-xl">{icon}</span>
        </div>
      )}
      <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;
