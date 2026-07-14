import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Clock,
  MapPin,
  Stethoscope,
} from 'lucide-react';
import PageHero from '../components/shared/PageHero';
import SectionHeading from '../components/shared/SectionHeading';
import HighlightBox from '../components/shared/HighlightBox';
import { Link } from 'react-router-dom';
const AboutUs = () => {
  const teamMembers = [
    {
      name: 'Dr. Archa Bhargava',
      role: 'Chief Dental Surgeon',
      specialty: 'Implantology & Cosmetic Dentistry',
      experience: '15+ Years',
      image:
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Senior Orthodontist',
      specialty: 'Braces & Aligners',
      experience: '12+ Years',
      image:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Endodontist',
      specialty: 'Root Canal Treatment',
      experience: '10+ Years',
      image:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Dr. Amit Verma',
      role: 'Periodontist',
      specialty: 'Gum Treatment & Surgery',
      experience: '8+ Years',
      image:
        'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face',
    },
  ];

  const timeline = [
    {
      year: '2008',
      title: 'Foundation',
      description:
        'Dentedge Dental Clinic was established in Connaught Place, New Delhi with a vision to provide world-class dental care.',
    },
    {
      year: '2012',
      title: 'Expansion',
      description:
        'Expanded our facility with state-of-the-art equipment and introduced advanced implant procedures.',
    },
    {
      year: '2016',
      title: 'Center of Excellence',
      description:
        'Became a recognized center of excellence for dental implants and cosmetic dentistry in Delhi NCR.',
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description:
        'Implemented digital dentistry solutions including 3D imaging, CAD/CAM technology, and online consultations.',
    },
    {
      year: '2024',
      title: 'Community Impact',
      description:
        'Crossed 10,000+ successful treatments and expanded our outreach programs to underserved communities.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description:
        'Every treatment decision is made with your comfort, safety, and long-term oral health as our priority.',
    },
    {
      icon: Award,
      title: 'Clinical Excellence',
      description:
        'Our team continuously updates their skills with the latest advancements in dental science and technology.',
    },
    {
      icon: Users,
      title: 'Integrity & Trust',
      description:
        'We maintain transparent communication about treatments, procedures, and costs with all our patients.',
    },
    {
      icon: Stethoscope,
      title: 'Preventive Focus',
      description:
        'We emphasize preventive dental care to help you maintain healthy teeth and avoid complex procedures.',
    },
  ];

  const stats = [
    { value: '15+', label: 'Years of Excellence' },
    { value: '10,000+', label: 'Happy Patients' },
    { value: '25+', label: 'Dental Specialists' },
    { value: '50,000+', label: 'Procedures Completed' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="About Dentedge Dental Clinic"
          subtitle="Delhi NCR's premier dental care center, delivering world-class treatments with compassion, precision, and cutting-edge technology since 2008."
        />

        {/* Stats Section */}
        <section className="py-12 bg-card">
          <div className=" mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className=" mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <SectionHeading>Our Story</SectionHeading>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Dentedge Dental Clinic is a contemporary dental care center
                offering comprehensive treatment with a strong focus on
                odontology and dental implants. Located in the heart of Delhi at
                Connaught Place, Dentedge provides world-class dental services
                in a calm, comfortable, and patient-friendly environment.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need routine dental care, advanced implant
                procedures, or a complete smile makeover, our experienced dental
                professionals ensure the highest quality treatment using
                state-of-the-art technology.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Dentedge aims to become a preferred dental care provider across
                India by delivering top-quality services, maintaining the
                highest standards of hygiene, and adopting the latest pain
                management techniques.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop"
                alt="Modern dental clinic interior"
                className="rounded-2xl shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6" />
                  <div>
                    <div className="font-semibold">Connaught Place</div>
                    <div className="text-sm text-primary-foreground/80">
                      New Delhi
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-card py-16">
          <div className=" mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-background rounded-2xl p-8 "
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  Our Mission
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide exceptional dental care that transforms smiles and
                  improves lives. We are committed to delivering personalized
                  treatments using advanced technology while maintaining the
                  highest standards of ethics, hygiene, and patient safety.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-background rounded-2xl p-8 "
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  Our Vision
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become India's most trusted dental care provider,
                  recognized for clinical excellence, innovation, and
                  compassionate care. We envision a future where quality oral
                  healthcare is accessible to all communities across the nation.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className=" mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <SectionHeading className="mb-4">Our Core Values</SectionHeading>
            <p className="text-muted-foreground mx-auto">
              The principles that guide everything we do at Dentedge Dental
              Clinic.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6  hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-card py-20">
          <div className=" mx-auto px-6">
            {/* HEADER */}
            <div className="text-center mb-16">
              <SectionHeading className="mb-4">Our Journey</SectionHeading>
              <p className="mx-auto text-muted-foreground text-lg">
                A timeline of milestones in our commitment to dental excellence.
              </p>
            </div>

            <div className="relative">
              {/* TIMELINE SPINE */}
              <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-green md:-translate-x-1/2" />

              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.6,
                    ease: 'easeOut',
                    delay: index * 0.08,
                  }}
                  className={`relative mb-16 flex ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* DOT */}
                  <div className="absolute left-6 md:left-1/2 z-10 -translate-x-1/2">
                    <div className="h-5 w-5 rounded-full bg-primary " />
                  </div>

                  {/* CONTENT */}
                  <div
                    className={`ml-14 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'
                    }`}
                  >
                    <div className="group relative rounded-3xl bg-background p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                      {/* YEAR */}
                      <div className="mb-3 inline-flex items-center gap-2 text-primary font-semibold tracking-wide">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">{item.year}</span>
                      </div>

                      {/* TITLE */}
                      <h3 className="mb-3 text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className=" mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <SectionHeading className="mb-4">
              Meet Our Expert Team
            </SectionHeading>
            <p className="text-muted-foreground  mx-auto">
              Our team of highly qualified dental specialists brings decades of
              combined experience and a passion for transforming smiles.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden  hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-xs text-muted-foreground mb-1">
                    {member.specialty}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {member.experience} Experience
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Commitment Section */}
        <section className=" mx-auto px-6 pb-16">
          <HighlightBox>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Our Commitment to You
              </h3>
              <p className="text-foreground leading-relaxed  mx-auto">
                Our relationship with patients is built on the principles of
                integrity, respect, and trust. Maintaining exceptional standards
                of patient care is central to our mission of being the best
                dental care clinic in Delhi NCR. We are deeply committed to
                ethics, transparency, and patient satisfaction.
              </p>
            </div>
          </HighlightBox>
        </section>

        {/* CTA Section */}
        <section className="bg-green py-16">
          <div className=" mx-auto px-6 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4"
            >
              Ready to Experience World-Class Dental Care?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-gray-700 mb-8  mx-auto"
            >
              Schedule a consultation with our expert team and take the first
              step towards a healthier, brighter smile.
            </motion.p>
            <Link
              to="/booking"
              className="
    inline-flex items-center justify-center
    px-8 py-4
    rounded-full
    bg-card text-primary
    font-semibold
    transition-all duration-300 ease-out
    hover:bg-primary hover:text-white
    hover:shadow-lg hover:scale-[1.04]
    focus:outline-none focus:ring-2 focus:ring-primary/40
  "
            >
              Book Your Appointment
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutUs;
