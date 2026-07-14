import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import CTAButton from '../components/shared/CTAButton';
const Smile = () => {
  const treatments = [
    {
      title: 'Teeth Lightening (Bleaching)',
      desc: 'Teeth lightening helps reduce stains and discoloration caused by food, beverages, aging, or lifestyle habits—giving you a brighter, youthful smile.',
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80',
    },
   
    {
      title: 'Dental Implants',
      desc: 'Titanium implants are surgically placed into the jawbone to replace missing teeth. They offer a permanent, natural-looking solution with high success rates.',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80',
    },
    {
      title: 'Bonding',
      desc: 'Dental bonding uses composite resin to fix chips, gaps, discoloration, and minor misalignment—improving aesthetics in a single visit.',
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    },
    {
      title: 'Dental Bridge',
      desc: 'A dental bridge replaces missing teeth using crowns anchored to adjacent teeth, restoring bite function and appearance permanently.',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80',
    },
    {
      title: 'Reshaping & Contouring',
      desc: 'This quick cosmetic procedure corrects uneven, chipped, cracked, or overlapping teeth—often completed in one session.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    },
    {
      title: 'Cosmetic Gum Surgery',
      desc: 'Laser gum sculpting corrects a gummy smile by removing excess tissue, revealing a balanced, confident smile.',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80',
    },
  ];

  const benefits = [
    'Advanced cosmetic dentistry',
    'Experienced dental specialists',
    'Painless & modern techniques',
    'Natural-looking results',
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Reshaping & Contouring of Teeth"
          subtitle="Discover modern cosmetic dentistry solutions designed to enhance your smile, boost confidence, and restore natural aesthetics."
        />

        <section className=" mx-auto px-6 py-16">
          {/* Intro Highlight with Image */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            <HighlightBox>
              <p className="text-foreground leading-relaxed text-lg">
                Cosmetic dentistry blends science and artistry to create beautiful smiles. At Dentedge Dental Clinic, our reshaping and contouring treatments combine advanced dental techniques with precision care to deliver natural, long-lasting results.
              </p>
            </HighlightBox>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1445527815219-ecbfec67492e?w=800&q=80" 
                alt="Beautiful confident smile after cosmetic dentistry"
                className="w-full h-[280px] object-cover"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {treatments.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="grid md:grid-cols-3">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-[180px] md:h-full object-cover"
                    />
                    <div className="md:col-span-2 p-6">
                      <h2 className="text-xl font-semibold text-card-foreground mb-3 hover:text-primary transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card rounded-2xl shadow-sm  overflow-hidden sticky top-24"
              >
               
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-4">
                    Why Choose Dentedge?
                  </h3>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center gap-2 text-muted-foreground">
                        <span className="text-primary">✔</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-primary rounded-2xl overflow-hidden sticky top-[420px]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&q=80" 
                  alt="Patient consultation for smile makeover"
                  className="w-full h-[150px] object-cover opacity-30"
                />
                <div className="p-6 -mt-[150px] relative z-10 text-primary-foreground">
                  <h3 className="text-xl font-semibold mb-3">
                    Ready for a Smile Makeover?
                  </h3>
                  <p className="text-primary-foreground/80 mb-6">
                    Book a consultation with our cosmetic experts and transform your smile today.
                  </p>
                  <CTAButton to="/booking" className="w-full bg-card text-primary hover:bg-card/90">
                    Book Appointment
                  </CTAButton>
                </div>
              </motion.div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Smile;
