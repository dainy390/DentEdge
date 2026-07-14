import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import video1 from '../assets/video1.webm'
const RootCanal = () => {
  const signs = [
    'Severe pain while chewing or applying pressure',
    'Prolonged sensitivity to hot or cold',
    'Darkening or discoloration of the tooth',
    'Swelling or tenderness in nearby gums',
    'Recurring pimple or swelling on gums',
  ];

  const infoCards = [
    {
      title: 'Is a Crown Needed After RCT?',
      description: 'Root-treated teeth can become brittle over time as there is no pulp keeping the tooth alive. Crowns are often recommended to protect the tooth from fractures and significantly extend its lifespan.',
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    },
    {
      title: 'How Long Will the Tooth Last?',
      description: 'With proper care, most root canal–treated teeth can last as long as natural teeth. Good oral hygiene and regular dental checkups are key to long-term success.',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Root Canal Treatment in Delhi NCR"
          subtitle="Advanced restorative dental care to relieve pain, save natural teeth, and restore full oral health."
        />

        <section className=" mx-auto px-6 py-16 space-y-16">
          {/* Intro with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>
                Restorative dental treatments today help patients achieve optimal dental health, function, and aesthetics. These treatments restore teeth and gums to health and include fillings, root canals, inlays, onlays, and posts & cores.
              </p>
              <p>
                When a tooth becomes infected or damaged, the affected portion must be removed and restored. This rehabilitation preserves the tooth's appearance and performance and often prevents extraction.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
             <video src={video1} autoPlay muted loop/>
            </div>
          </motion.div>

          {/* Highlight */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <HighlightBox>
                <p className="text-foreground text-lg">
                  You can get the best root canal treatment in Delhi NCR at{' '}
                  <span className="font-semibold text-primary">Dentedge Dental Clinic</span>, where your comfort and long-term oral health come first.
                </p>
              </HighlightBox>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80" 
                alt="Modern dental clinic reception"
                className="w-full h-[200px] object-cover"
              />
            </motion.div>
          </div>

          {/* Signs Section */}
          <div className="space-y-6">
            <SectionHeading>Signs You May Need a Root Canal</SectionHeading>
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="grid sm:grid-cols-1 gap-4">
                {signs.map((sign, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3 p-4 bg-card rounded-xl "
                  >
                    <span className="text-primary mt-0.5">•</span>
                    <span className="text-muted-foreground">{sign}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80" 
                  alt="Patient consulting with dentist about tooth pain"
                  className="w-full h-[350px] object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* Procedure Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm  overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              <img 
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80" 
                alt="Dental tools and equipment for root canal treatment"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="p-8 space-y-4">
                <SectionHeading>What Root Canal Treatment Involves</SectionHeading>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Root canal treatment does not cause pain — it relieves it. The area is carefully numbed, ensuring comfort throughout the procedure. Sensations felt are similar to a routine filling and are not painful.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {infoCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <img 
                  src={card.image} 
                  alt={card.title}
                  className="w-full h-[200px] object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Alternatives Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80" 
                alt="Dental implant and bridge alternatives"
                className="w-full h-[200px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  Alternatives to Root Canal Treatment
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Alternatives include no treatment or tooth extraction, both of which may worsen infection. After extraction, replacement options include dental implants, bridges, or removable dentures. Root canal treatment is often the best way to save your natural tooth and avoid complex procedures.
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

export default RootCanal;
