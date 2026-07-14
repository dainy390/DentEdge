import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import { Crown, Layers, Shield, Sparkles, CheckCircle } from 'lucide-react';
import img from '../assets/img1.jpg'
const Bridges = () => {
  const crownTypes = [
    {
      title: 'Porcelain Crowns',
      desc: 'All-ceramic crowns that provide the most natural appearance. Ideal for front teeth where aesthetics are paramount.',
      icon: Sparkles,
    },
    {
      title: 'Porcelain-Fused-to-Metal',
      desc: 'Combines the strength of metal with the natural look of porcelain. Suitable for both front and back teeth.',
      icon: Layers,
    },
    {
      title: 'Metal Crowns',
      desc: 'Gold or metal alloy crowns that offer exceptional durability. Best for back teeth where strength is essential.',
      icon: Shield,
    },
    {
      title: 'Zirconia Crowns',
      desc: 'High-strength ceramic crowns that combine durability with excellent aesthetics. Ideal for any tooth position.',
      icon: Crown,
    },
  ];

  const bridgeTypes = [
    {
      title: 'Traditional Bridge',
      desc: 'The most common type, consisting of pontics (false teeth) held by dental crowns cemented onto the adjacent natural teeth.',
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80',
    },
    {
      title: 'Cantilever Bridge',
      desc: 'Used when there are adjacent teeth on only one side of the missing tooth. The pontic is supported by one or more crowns on one side only.',
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    },
    {
      title: 'Maryland Bridge',
      desc: 'A conservative option using a metal or porcelain framework bonded to the backs of adjacent teeth. Minimal tooth preparation required.',
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80',
    },
    {
      title: 'Implant-Supported Bridge',
      desc: 'Bridges supported by dental implants rather than natural teeth. Ideal for multiple missing teeth without affecting healthy teeth.',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    },
  ];

  const benefits = [
    'Restore natural smile appearance',
    'Maintain proper bite alignment',
    'Prevent remaining teeth from shifting',
    'Distribute bite forces evenly',
    'Improve chewing and speaking',
    'Long-lasting with proper care',
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation & Examination',
      desc: 'Comprehensive assessment of your oral health, X-rays, and discussion of the best restoration options for your needs.',
    },
    {
      step: '02',
      title: 'Tooth Preparation',
      desc: 'The affected tooth is reshaped to accommodate the crown, or adjacent teeth are prepared to support a bridge.',
    },
    {
      step: '03',
      title: 'Impressions',
      desc: 'Precise digital or physical impressions are taken and sent to our dental laboratory for custom fabrication.',
    },
    {
      step: '04',
      title: 'Temporary Restoration',
      desc: 'A temporary crown or bridge protects your prepared teeth while the permanent restoration is being crafted.',
    },
    {
      step: '05',
      title: 'Final Placement',
      desc: 'The custom crown or bridge is carefully fitted, adjusted for perfect bite, and permanently cemented.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Dental Bridges & Crowns"
          subtitle="Restore damaged or missing teeth with precision-crafted crowns and bridges that blend seamlessly with your natural smile."
        />

        <section className=" mx-auto px-6 py-16">
          {/* Intro with Image */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            <HighlightBox>
              <p className="text-foreground leading-relaxed text-lg">
                Dental crowns and bridges are time-tested restorative solutions that protect damaged teeth and replace missing ones. At Dentedge Dental Clinic, we use premium materials and advanced techniques to create restorations that look natural and last for years.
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
                src={img}
                alt="Dental crown and bridge procedure"
                className="w-full h-[280px] object-cover"
              />
            </motion.div>
          </div>

          {/* Crowns Section with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-xl mb-8"
          >
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80" 
              alt="Modern dental crown fabrication and placement"
              className="w-full h-[300px] object-cover"
            />
          </motion.div>
          
          <SectionHeading className="mb-8">Types of Dental Crowns</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {crownTypes.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl shadow-sm  p-6 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bridges Section with Images */}
          <SectionHeading className="mb-8">Types of Dental Bridges</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {bridgeTypes.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card rounded-2xl  overflow-hidden hover:shadow-lg transition-all"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-[180px] object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Benefits with Image */}
          <div className="bg-accent rounded-2xl overflow-hidden mb-16">
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1445527815219-ecbfec67492e?w=800&q=80" 
                alt="Beautiful smile restored with dental crowns"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <SectionHeading className="mb-6">Benefits of Crowns & Bridges</SectionHeading>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Process */}
          <SectionHeading className="mb-8">The Treatment Process</SectionHeading>
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="space-y-6">
              {process.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="bg-card rounded-xl  p-6 flex-1 hover:shadow-lg transition-shadow">
                    <h3 className="text-lg font-semibold text-card-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-xl h-fit sticky top-24"
            >
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80" 
                alt="Advanced dental laboratory and equipment"
                className="w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>

          {/* Care Tips with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm  overflow-hidden mb-16"
          >
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&q=80" 
                alt="Dental hygiene for crown and bridge care"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">Caring for Your Restoration</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Brush twice daily with fluoride toothpaste and a soft-bristled brush
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Floss daily, using floss threaders for bridges to clean under the pontic
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Avoid chewing hard foods like ice, hard candy, or popcorn kernels
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Visit Dentedge every 6 months for professional cleanings and checkups
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Report any discomfort, looseness, or changes immediately
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <CTAButton to="/booking">Schedule Your Consultation</CTAButton>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Bridges;
