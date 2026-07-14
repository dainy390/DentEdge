import { motion } from "framer-motion";
import videoSrc from '../../assets/bg.webm'
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const headline = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.95,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1], // cinematic ease
    },
  },
};

const subline = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(6px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      delay: 0.2,
      ease: "easeOut",
    },
  },
};

const PageHero = ({ title, subtitle}) => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>


      {/* VIGNETTE */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85))]" />

      {/* CONTENT */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.h1
          variants={headline}
          className="text-white font-extrabold tracking-tight leading-[0.95]
                     text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl"
        >
          {title}
        </motion.h1>

        <motion.p
          variants={subline}
          className="mt-8  text-white/75
                     text-lg sm:text-xl md:text-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </motion.div>

    </section>
  );
};

export default PageHero;
