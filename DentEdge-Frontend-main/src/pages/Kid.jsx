import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import { Baby, Shield, Heart, Smile, Star, Sparkles, CheckCircle } from 'lucide-react';
import image from '../assets/image1.webp'
const Kid = () => {
  const services = [
    {
      title: 'Preventive Care',
      desc: 'Regular checkups, cleanings, fluoride treatments, and dental sealants to protect your child\'s teeth from cavities and decay.',
      icon: Shield,
    },
    {
      title: 'Cavity Treatment',
      desc: 'Gentle and painless cavity fillings using tooth-colored materials that blend naturally with your child\'s teeth.',
      icon: Sparkles,
    },
    {
      title: 'Pulp Therapy',
      desc: 'When decay reaches the tooth pulp, we perform gentle pulpotomy or pulpectomy to save the baby tooth until it naturally falls out.',
      icon: Heart,
    },
    {
      title: 'Space Maintainers',
      desc: 'Custom appliances to hold space for permanent teeth when baby teeth are lost prematurely, ensuring proper alignment.',
      icon: Star,
    },
    {
      title: 'Habit Counseling',
      desc: 'Gentle guidance to help children overcome thumb-sucking, tongue-thrusting, and other habits that can affect dental development.',
      icon: Baby,
    },
    {
      title: 'Emergency Care',
      desc: 'Immediate treatment for dental emergencies including knocked-out teeth, toothaches, and dental trauma from accidents.',
      icon: Smile,
    },
  ];

  const reasons = [
    'Child-friendly, welcoming environment',
    'Experienced pediatric dental specialists',
    'Painless and anxiety-free treatments',
    'Fun activities to distract and comfort',
    'Education on proper brushing techniques',
    'Flexible scheduling for busy families',
  ];

  const ageGuidelines = [
    {
      age: '0-2 Years',
      title: 'First Visit',
      desc: 'Schedule your child\'s first dental visit by their first birthday or when the first tooth appears. Early visits help establish good habits.',
      image: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=800&q=80',
    },
    {
      age: '2-6 Years',
      title: 'Primary Teeth Care',
      desc: 'Regular checkups every 6 months, introduction to brushing and flossing, and preventive treatments like fluoride and sealants.',
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80',
    },
    {
      age: '6-12 Years',
      title: 'Mixed Dentition',
      desc: 'Monitoring the transition from baby to permanent teeth, orthodontic assessments, and continued preventive care.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
    },
    {
      age: '12+ Years',
      title: 'Permanent Teeth',
      desc: 'Focus on maintaining healthy permanent teeth, orthodontic treatment if needed, and education on lifelong oral health.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Kids Dentistry"
          subtitle="Creating positive dental experiences for children with gentle, caring treatment in a fun and friendly environment designed to put young patients at ease."
        />

        <section className=" mx-auto px-6 py-16">
          {/* Intro with Image */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            <HighlightBox>
              <p className="text-foreground leading-relaxed text-lg">
                At Dentedge Dental Clinic, we understand that a child's early dental experiences shape their attitude toward oral health for life. Our pediatric dentistry team specializes in making dental visits fun, comfortable, and stress-free for children of all ages.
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
                src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80" 
                alt="Happy child at dental clinic"
                className="w-full h-[280px] object-cover"
              />
            </motion.div>
          </div>

       
          
          <SectionHeading className="mb-8">Our Pediatric Services</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-card rounded-2xl shadow-sm 
                 p-6 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Age Guidelines with Images */}
          <SectionHeading className="mb-8">Dental Care by Age</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {ageGuidelines.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card rounded-2xl 
                 overflow-hidden hover:shadow-lg transition-all"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-[180px] object-cover"
                />
                <div className="p-6">
                  <div className="inline-block bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full mb-4">
                    {item.age}
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Us with Image */}
          <div className="bg-accent rounded-2xl overflow-hidden mb-16">
            <div className="grid lg:grid-cols-3">
              <img 
                src={image}
                alt="Friendly dentist with young patient"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <SectionHeading className="mb-6">Why Parents Choose Dentedge</SectionHeading>
                <div className="grid sm:grid-cols-2 gap-4">
                  {reasons.map((reason, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{reason}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tips Section with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm 
             overflow-hidden mb-16"
          >
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=800&q=80" 
                alt="Parent helping child brush teeth"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">Tips for Parents</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Start brushing as soon as the first tooth appears using a soft-bristled brush
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Use fluoride toothpaste in pea-sized amounts for children over 2 years
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Limit sugary snacks and drinks, especially between meals
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Make brushing fun with songs, timers, or reward charts
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    Lead by example—brush and floss together as a family
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <CTAButton to="/booking">Book Your Child's Appointment</CTAButton>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Kid;
