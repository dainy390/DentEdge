import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import SectionHeading from '../components/shared/SectionHeading';
import FeatureCard from '../components/shared/FeatureCard';
import CTAButton from '../components/shared/CTAButton';
import img from '../assets/image3.webp'
const DentalImplants = () => {
  const advantages = [
    {
      title: 'Eat Better',
      description: 'Enjoy strong biting force similar to natural teeth, allowing effective chewing and improved digestion.',
      icon: '🍎',
    },
    {
      title: 'Speak Better',
      description: 'Implants stay firmly in place, enabling confident speech without fear of slipping.',
      icon: '💬',
    },
    {
      title: 'Look Better',
      description: 'Dental implants closely resemble natural teeth, restoring your smile and facial appearance.',
      icon: '✨',
    },
    {
      title: 'Feel Better',
      description: 'Implant-supported dentures reduce bulk and discomfort, offering firm stability without sliding.',
      icon: '💪',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Best Dental Implant Clinic in Delhi NCR"
          subtitle="Dental implants are the most precious gift of modern dentistry, offering natural-looking teeth with full functionality and long-term confidence for patients of all ages."
        />

        <section className=" mx-auto px-6 py-16 space-y-16">
          {/* Hero Image Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80" 
                alt="Dental implant model showing titanium post and crown"
                className="w-full h-[350px] object-cover"
              />
            </div>
            <HighlightBox>
              <div className="space-y-4">
                <p className="text-foreground leading-relaxed">
                  Dental implants are the restorative prostheses that are titanium fixtures screwed into the jawbone, acting as an anchor to hold a tooth or a set of teeth. These implants later support crowns, bridges, or dental plates—just like natural roots.
                </p>
                <p className="text-foreground leading-relaxed">
                  They are the most effective alternative to bridges and removable dentures and are considered the most permanent dental solution available today.
                </p>
              </div>
            </HighlightBox>
          </motion.div>

          {/* What are Dental Implants */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            <div className="order-2 lg:order-1 space-y-4">
              <SectionHeading>What are Dental Implants?</SectionHeading>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Dental implants replace the root or roots of your teeth and are placed securely in the jawbone beneath the gums. Once healed, they remain invisible and provide a strong base for crowns, bridges, or dentures.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Made from lightweight and biocompatible titanium, dental implants have the highest success rate among implanted surgical devices. They also preserve surrounding teeth, unlike traditional bridges.
              </p>
            </div>
            <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80" 
                alt="Dentist examining patient's teeth during consultation"
                className="w-full h-[300px] object-cover"
              />
            </div>
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm  overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              <img 
                src={img}
                alt="Modern dental surgery procedure"
                className="w-full h-[300px] lg:h-full object-cover"
              />
              <div className="p-8 space-y-4">
                <SectionHeading>How Does It Work?</SectionHeading>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Dental implants fuse with your jawbone to provide stable support for artificial teeth. This prevents movement, slipping, or discomfort, allowing better chewing and clear speech.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Unlike ordinary bridges, implants do not require grinding or preparing neighboring teeth. Healthy gums and adequate bone density are essential for a successful implant procedure.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Dentedge Section */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <HighlightBox>
              <div className="space-y-4">
                <p className="text-foreground leading-relaxed text-lg">
                  At Dentedge, our experienced implant dentists in Delhi provide advanced dental implant treatments using the latest technology. We focus on solving dental problems from the root level to deliver long-lasting results.
                </p>
                <p className="text-foreground leading-relaxed text-lg font-medium">
                  If you're searching for the best dental implant specialist in Delhi NCR, Dentedge is your one-stop solution.
                </p>
              </div>
            </HighlightBox>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80" 
                alt="Professional dental clinic interior"
                className="w-full h-[300px] object-cover"
              />
            </motion.div>
          </div>

          {/* Advantages */}
          <div className="space-y-8">
            <div className="text-center">
              <SectionHeading>Major Advantages of Dental Implants</SectionHeading>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {advantages.map((advantage, index) => (
                <FeatureCard
                  key={index}
                  title={advantage.title}
                  description={advantage.description}
                  icon={advantage.icon}
                  index={index}
                />
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
         
            </motion.div>
          </div>

          {/* Confidence Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm   overflow-hidden"
          >
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80" 
                alt="Confident person with a healthy smile"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-10 flex items-center">
                <p className="text-foreground text-lg leading-relaxed">
                  With restored chewing, speaking, and smiling abilities, dental implants significantly boost confidence and quality of life. Dentedge Dental Care proudly houses some of the best dental implant specialists in Delhi.
                </p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <CTAButton to="/booking">Book Your Consultation</CTAButton>
        </section>
      </main>
    </div>
  );
};

export default DentalImplants;
