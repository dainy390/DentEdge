import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import { CheckCircle, Clock, Smile, Shield, Star, Sparkles } from 'lucide-react';

const Braces = () => {
  const bracesTypes = [
    {
      title: 'Metal Braces',
      desc: 'Traditional metal braces are the most common type. Made from high-grade stainless steel, they are highly effective for complex alignment issues and offer reliable, time-tested results.',
      icon: Shield,
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80',
    },
    {
      title: 'Ceramic Braces',
      desc: 'Ceramic braces use tooth-colored or clear brackets that blend with your teeth. They offer the same effectiveness as metal braces with a more aesthetic appearance.',
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80',
    },
    {
      title: 'Lingual Braces',
      desc: 'Lingual braces are placed behind the teeth, making them completely invisible from the front. Ideal for adults who want discreet orthodontic treatment.',
      icon: Star,
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80',
    },
    {
      title: 'Clear Aligners',
      desc: 'Removable, virtually invisible aligners that gradually straighten teeth. Perfect for mild to moderate alignment issues with the flexibility to eat and clean normally.',
      icon: Smile,
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    },
  ];

  const benefits = [
    'Improved smile aesthetics',
    'Better oral hygiene access',
    'Corrected bite alignment',
    'Enhanced speech clarity',
    'Reduced teeth grinding',
    'Long-lasting results',
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation & Assessment',
      desc: 'Comprehensive examination including X-rays, photographs, and digital impressions to create your personalized treatment plan.',
    },
    {
      step: '02',
      title: 'Treatment Planning',
      desc: 'Our orthodontists design a customized treatment timeline showing the expected movement of your teeth at each stage.',
    },
    {
      step: '03',
      title: 'Braces Placement',
      desc: 'Careful placement of brackets and wires or fitting of aligners, with detailed instructions for care and maintenance.',
    },
    {
      step: '04',
      title: 'Regular Adjustments',
      desc: 'Scheduled appointments every 4-6 weeks to adjust braces and monitor progress towards your perfect smile.',
    },
    {
      step: '05',
      title: 'Retention Phase',
      desc: 'After braces removal, retainers are provided to maintain your new smile and prevent teeth from shifting back.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Orthodontic Braces Treatment"
          subtitle="Achieve a perfectly aligned smile with our advanced orthodontic solutions. From traditional braces to invisible aligners, we offer treatments tailored to your lifestyle."
        />

        <section className=" mx-auto px-6 py-16">
          {/* Intro with Image */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            <HighlightBox>
              <p className="text-foreground leading-relaxed text-lg">
                Orthodontic treatment at Dentedge Dental Clinic combines precision technology with expert care. Whether you're an adult seeking discreet alignment or a parent exploring options for your child, our orthodontists provide personalized solutions for every age and lifestyle.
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
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80" 
                alt="Patient smiling with orthodontic braces"
                className="w-full h-[280px] object-cover"
              />
            </motion.div>
          </div>

          {/* Types of Braces */}
          <SectionHeading className="mb-8">Types of Braces We Offer</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {bracesTypes.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-[180px] object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Benefits with Image */}
          <div className="bg-accent rounded-2xl overflow-hidden mb-16">
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1445527815219-ecbfec67492e?w=800&q=80" 
                alt="Beautiful smile after orthodontic treatment"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <SectionHeading className="mb-6">Benefits of Orthodontic Treatment</SectionHeading>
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

          {/* Treatment Process */}
          <SectionHeading className="mb-8">Our Treatment Process</SectionHeading>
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
                alt="Modern orthodontic treatment room"
                className="w-full h-[500px] object-cover"
              />
            </motion.div>
          </div>

          {/* Duration Info */}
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
                alt="Patient with orthodontist during follow-up"
                className="w-full h-[200px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <div className="flex items-start gap-4">
                  <Clock className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">Treatment Duration</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Treatment time varies based on the complexity of your case. Simple alignment issues may take 6-12 months, while more complex cases can require 18-24 months. Our orthodontists will provide a detailed timeline during your consultation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <CTAButton to="/booking">Schedule Orthodontic Consultation</CTAButton>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Braces;
