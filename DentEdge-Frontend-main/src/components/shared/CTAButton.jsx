import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTAButton = ({
  children,
  to = "/booking",
  variant = "primary",
  className = "",
}) => {
  const base =
    "inline-block px-10 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg";

  const variants = {
    primary:
      "bg-primary hover:bg-primary/90 text-primary-foreground",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="text-center"
    >
      <Link
        to={to}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </Link>
    </motion.div>
  );
};

export default CTAButton;