import { motion } from 'framer-motion';
import PageHero from '../components/shared/PageHero';
import HighlightBox from '../components/shared/HighlightBox';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import img from '../assets/image2.webp'
import img2 from '../assets/img3.jpg'
import video from '../assets/video2.webm'
const TeethWhitening = () => {
  const procedureSteps = [
    'A cheek retractor is placed to expose the aesthetic zone.',
    'Gums are protected using a rubber dam or protective resin.',
    'A peroxide-based bleaching gel is applied for 15–30 minutes.',
    'The gel is removed and reapplied for multiple sessions if needed.',
    'Optional light activation may be used to enhance results.',
    'Teeth shade is evaluated after each application.',
    'Final shade improvement is measured after treatment.',
  ];

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Teeth Whitening Treatment in Delhi NCR"
          subtitle="Brighten your smile safely with professional teeth whitening treatments designed for natural, long-lasting results."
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
                Technically, <strong className="text-foreground">tooth whitening</strong> restores the natural color of your teeth, while <strong className="text-foreground">bleaching</strong> lightens teeth beyond their natural shade. Although these terms are often used interchangeably, both require controlled and professional procedures.
              </p>
              <p>
                At Dentedge Dental Clinic, we offer advanced and safe teeth whitening treatments in Delhi NCR, ensuring brighter smiles without harming enamel or causing long-term sensitivity.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1445527815219-ecbfec67492e?w=800&q=80" 
                alt="Bright white smile after teeth whitening treatment"
                className="w-full h-[350px] object-cover"
              />
            </div>
          </motion.div>

          {/* Highlight with Image */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <HighlightBox>
                <p className="text-foreground text-lg">
                  Professional supervision is essential — excessive or improper bleaching can cause sensitivity, dullness, and even surface damage to teeth, crowns, or veneers.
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
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80" 
                alt="Dentist consultation for whitening treatment"
                className="w-full h-[180px] object-cover"
              />
            </motion.div>
          </div>

          {/* Options Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <img 
                src={img}
                alt="In-office professional teeth whitening procedure"
                className="w-full h-[200px] object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  In-Office Teeth Whitening
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Performed by an experienced dentist using high-strength peroxide agents (30–45%). This method delivers fast, controlled, and dramatic results in a single session.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <img 
                src={img2}
                alt="At-home teeth whitening kit and trays"
                className="w-full h-[200px] object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  At-Home Whitening
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Uses lower peroxide concentrations (3–15%) through custom trays. This option provides gradual whitening and is ideal for maintenance after in-office treatment.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Caution Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="grid lg:grid-cols-3">
              <img 
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80" 
                alt="Dental equipment used in whitening treatment"
                className="w-full h-[200px] lg:h-full object-cover"
              />
              <div className="lg:col-span-2 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  Why Over-Bleaching Is Harmful
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Stronger peroxide solutions whiten teeth faster, but prolonged exposure can dehydrate enamel, increase sensitivity, and dull the natural shine of your teeth. Balanced treatment and professional guidance are key to safe whitening.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Procedure */}
          <div className="space-y-6">
            <SectionHeading>In-Office Teeth Whitening Procedure</SectionHeading>
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="grid gap-4">
                {procedureSteps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex items-start gap-4 bg-card  rounded-xl p-5"
                  >
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center text-sm">
                      {idx + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl overflow-hidden shadow-xl h-fit"
              >
               <video src ={video} autoPlay loop muted/>
              </motion.div>
            </div>
          </div>

          {/* Post Treatment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl shadow-sm  overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="grid lg:grid-cols-3">
              <div className="lg:col-span-2 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-4">
                  After the Treatment
                </h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Teeth may appear whiter immediately due to temporary dehydration. The true shade settles after a few days. If the desired brightness isn't achieved, follow-up sessions or at-home trays may be recommended.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80" 
                alt="Happy patient with bright smile after treatment"
                className="w-full h-[200px] lg:h-full object-cover"
              />
            </div>
          </motion.div>

          {/* CTA */}
          <CTAButton to="/booking">Book Whitening Consultation</CTAButton>
        </section>
      </main>
    </div>
  );
};

export default TeethWhitening;
