import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import { AlertCircle, Shield, Zap, Heart, CheckCircle, ArrowRight } from 'lucide-react';
import img from '../assets/image3.webp';
import gum from '../assets/gum.png'
import gumDisease from '../assets/gumDisease.png'
const AdvancedGumTreatment = () => {
  const conditions = [
    {
      title: 'Gingivitis',
      desc: 'The earliest stage of gum disease, characterized by red, swollen gums that bleed easily. Fully reversible with proper treatment and improved oral hygiene.',
      severity: 'Mild',
    },
    {
      title: 'Periodontitis',
      desc: 'Advanced gum infection that damages soft tissue and can destroy the bone supporting teeth. Requires professional intervention to prevent tooth loss.',
      severity: 'Moderate',
    },
    {
      title: 'Advanced Periodontitis',
      desc: 'Severe form of gum disease with significant bone loss, loose teeth, and potential tooth loss. Aggressive treatment is essential.',
      severity: 'Severe',
    },
  ];

  const treatments = [
    {
      title: 'Scaling & Root Planing',
      desc: 'Deep cleaning procedure that removes plaque and tartar from below the gum line and smooths root surfaces to help gums reattach to teeth.',
      icon: Shield,
      image: img,
    },
    {
      title: 'Laser Gum Treatment',
      desc: 'Minimally invasive laser therapy that removes infected tissue, kills bacteria, and promotes faster healing with less discomfort than traditional surgery.',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80',
    },
    {
      title: 'Gum Grafting',
      desc: 'Surgical procedure to treat gum recession by transplanting tissue to cover exposed roots, protect against sensitivity, and improve aesthetics.',
      icon: Heart,
      image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
    },
    {
      title: 'Pocket Reduction Surgery',
      desc: 'Flap surgery to reduce the depth of periodontal pockets, making it easier to maintain clean gums and prevent disease progression.',
      icon: AlertCircle,
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=80',
    },
  ];

  const symptoms = [
    'Red, swollen, or tender gums',
    'Bleeding when brushing or flossing',
    'Persistent bad breath',
    'Receding gums',
    'Loose or shifting teeth',
    'Changes in bite alignment',
    'Pus between teeth and gums',
    'Pain when chewing',
  ];

  const riskFactors = [
    { factor: 'Smoking', desc: 'The most significant risk factor for gum disease development and treatment complications.' },
    { factor: 'Diabetes', desc: 'Impairs healing and increases susceptibility to infections, including gum disease.' },
    { factor: 'Poor Oral Hygiene', desc: 'Inadequate brushing and flossing allows plaque buildup and bacterial growth.' },
    { factor: 'Genetics', desc: 'Family history of gum disease may indicate higher susceptibility.' },
    { factor: 'Medications', desc: 'Certain drugs reduce saliva flow, which protects teeth and gums.' },
    { factor: 'Hormonal Changes', desc: 'Pregnancy, menstruation, and menopause can make gums more sensitive.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Advanced Gum Treatment"
          subtitle="Comprehensive periodontal care to treat gum disease, restore gum health, and protect your teeth with the latest minimally invasive techniques."
        />

        <section className=" mx-auto px-6 py-16">
          {/* Intro with Image */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            <HighlightBox>
              <p className="text-foreground leading-relaxed text-lg">
                Gum disease affects millions of people and is a leading cause of tooth loss in adults. At Dentedge Dental Clinic, our periodontal specialists use advanced diagnostic tools and treatment techniques to halt disease progression, restore gum health, and preserve your natural teeth.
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
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80" 
                alt="Periodontal examination and consultation"
                className="w-full h-[280px] object-cover"
              />
            </motion.div>
          </div>

          {/* Warning Signs with Image */}
          <SectionHeading className="mb-8">Warning Signs of Gum Disease</SectionHeading>
          <div className="bg-accent rounded-2xl overflow-hidden mb-16">
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&q=80" 
                alt="Dental professional examining gums"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-4">
                  {symptoms.map((symptom, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                      <span className="text-foreground text-sm">{symptom}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stages of Gum Disease */}
          <SectionHeading className="mb-8">Stages of Gum Disease</SectionHeading>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-xl mb-6"
          >
            <img 
              src={gumDisease}
              alt="Healthy gums and teeth examination"
              className="w-full h-[550px] object-fit"
            />
          </motion.div>
          <div className="flex flex-col md:flex-row gap-6 mb-16">
            {conditions.map((condition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex-1 relative"
              >
                <div className="bg-card rounded-2xl  p-6 h-full hover:shadow-lg transition-shadow">
                  <div className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${
                    condition.severity === 'Mild' ? 'bg-green-100 text-green-700' :
                    condition.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {condition.severity}
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">{condition.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{condition.desc}</p>
                </div>
                {index < conditions.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Treatments with Images */}
          <SectionHeading className="mb-8">Our Treatment Options</SectionHeading>
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {treatments.map((treatment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <img 
                  src={treatment.image} 
                  alt={treatment.title}
                  className="w-full h-[180px] object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <treatment.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                        {treatment.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{treatment.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Risk Factors */}
          <SectionHeading className="mb-8">Risk Factors for Gum Disease</SectionHeading>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden shadow-xl mb-6"
          >
            <img 
              src={gum}
              alt="Dental health consultation and prevention"
              className="w-full h-[550px] object-fill"
            />
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {riskFactors.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-card rounded-xl  p-5 hover:shadow-md transition-all"
              >
                <h4 className="font-semibold text-card-foreground mb-2">{item.factor}</h4>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Prevention Tips with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm  overflow-hidden mb-16"
          >
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1445527815219-ecbfec67492e?w=800&q=80" 
                alt="Healthy smile with proper gum care"
                className="w-full h-[250px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">Prevention & Maintenance</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    'Brush teeth twice daily for at least 2 minutes',
                    'Floss daily to remove plaque between teeth',
                    'Use antimicrobial mouthwash as recommended',
                    'Schedule professional cleanings every 6 months',
                    'Quit smoking and tobacco products',
                    'Maintain a balanced diet low in sugar',
                    'Manage underlying health conditions',
                    'Report any gum changes to your dentist promptly',
                  ].map((tip, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <div className="text-center">
            <CTAButton to="/booking">Book Periodontal Consultation</CTAButton>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdvancedGumTreatment;
