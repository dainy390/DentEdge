import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  CreditCard,
  Shield,
  Stethoscope,
  Plus,
} from "lucide-react";
import { useState } from "react";
import PageHero from "../components/shared/PageHero";
import CTAButton from "../components/shared/CTAButton";

const FAQ = () => {
  const [open, setOpen] = useState(null);

  const faqCategories = [
    {
      title: "General Questions",
      icon: HelpCircle,
      questions: [
        {
          question: "What are your clinic hours?",
          answer:
            "We are open Monday through Friday from 8:00 AM to 6:00 PM, and Saturday from 9:00 AM to 4:00 PM. We are closed on Sundays. For emergencies outside of regular hours, please call our emergency line.",
        },
        {
          question: "Do I need an appointment or do you accept walk-ins?",
          answer:
            "While we do accept walk-ins based on availability, we strongly recommend scheduling an appointment to ensure minimal wait times.",
        },
        {
          question: "How do I schedule an appointment?",
          answer:
            "You can schedule an appointment by calling our office, using our online booking system, or sending us an email.",
        },
        {
          question: "What should I bring to my first appointment?",
          answer:
            "Please bring a valid ID, insurance card, list of medications, and previous dental records if available.",
        },
      ],
    },
    {
      title: "Dental Procedures",
      icon: Stethoscope,
      questions: [
        {
          question: "Is teeth whitening safe?",
          answer:
            "Yes, professional teeth whitening performed by our dental team is completely safe and uses FDA-approved products.",
        },
        {
          question: "How long do dental implants last?",
          answer:
            "With proper care, dental implants can last a lifetime, although the crown may need replacement after 10–15 years.",
        },
        {
          question: "Does a root canal hurt?",
          answer:
            "Modern root canal procedures are virtually painless thanks to advanced anesthesia techniques.",
        },
      ],
    },
    {
      title: "Insurance & Payment",
      icon: CreditCard,
      questions: [
        {
          question: "What insurance plans do you accept?",
          answer:
            "We accept most major dental insurance plans including Delta Dental, Cigna, Aetna, and MetLife.",
        },
        {
          question: "Do you offer payment plans?",
          answer:
            "Yes, we offer flexible financing options and payment plans for treatments.",
        },
      ],
    },
    {
      title: "Emergency Care",
      icon: Clock,
      questions: [
        {
          question: "What constitutes a dental emergency?",
          answer:
            "Severe toothache, knocked-out teeth, swelling, infections, and uncontrolled bleeding are dental emergencies.",
        },
        {
          question: "Do you offer same-day emergency appointments?",
          answer:
            "Yes, we reserve time for emergency patients whenever possible.",
        },
      ],
    },
    {
      title: "Safety & Comfort",
      icon: Shield,
      questions: [
        {
          question: "What safety protocols do you follow?",
          answer:
            "We follow strict sterilization, PPE usage, and infection control procedures to ensure patient safety.",
        },
        {
          question: "Do you offer sedation for anxious patients?",
          answer:
            "Yes, we provide several sedation options including nitrous oxide and oral sedation.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our dental services, procedures, and policies."
      />

      {/* FAQ SECTION */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto space-y-4">
          {faqCategories.map((category, categoryIndex) => {
            const isOpen = open === categoryIndex;

            return (
              <div key={categoryIndex}>
                {/* Category Header */}
                <button
                  onClick={() =>
                    setOpen(isOpen ? null : categoryIndex)
                  }
                  className="w-full bg-green py-5 text-white px-10 rounded-4xl flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-full bg-neutral-100">
                      <category.icon className="w-5 h-5 text-neutral-700" />
                    </div>
                    <h2 className="text-2xl font-medium">
                      {category.title}
                    </h2>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 260 }}
                  >
                    <Plus className="w-6 h-6" />
                  </motion.div>
                </button>

                {/* Questions */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="py-10 px-6 space-y-6">
                        {category.questions.map((faq, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                          >
                            <h4 className="font-semibold mb-2">
                              {faq.question}
                            </h4>
                            <p className="text-muted-foreground text-sm">
                              {faq.answer}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-20 px-6 bg-muted/50">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mb-4"
          >
            Still Have Questions?
          </motion.h2>

          <p className="text-muted-foreground mb-10">
            Our team is happy to help you with any inquiries.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <a
              href="tel:+911234567890"
              className="flex items-center gap-2 px-6 py-3 bg-card rounded-xl shadow"
            >
              <Phone size={20} /> Call Us
            </a>

            <a
              href="mailto:info@dentalclinic.com"
              className="flex items-center gap-2 px-6 py-3 bg-card rounded-xl shadow"
            >
              <Mail size={20} /> Email
            </a>

            <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-xl shadow">
              <MessageCircle size={20} /> Live Chat
            </div>
          </div>

          {/* FIXED: no Link wrapper */}
          <CTAButton to="/contact-us">
            Visit Our Contact Page
          </CTAButton>
        </div>
      </section>

      {/* IMAGE + INFO */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">
              We're Here to Help You Smile
            </h2>

            <p className="text-muted-foreground mb-6">
              We believe informed patients make better decisions about their oral health.
            </p>

            {/* FIXED: no Link wrapper */}
            <CTAButton to="/services" variant="outline">
              Explore Our Services
            </CTAButton>
          </div>

          <motion.img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09"
            alt="Dental team"
            className="rounded-2xl shadow-2xl"
            whileHover={{ scale: 1.03 }}
          />
        </div>
      </section>
    </div>
  );
};

export default FAQ;