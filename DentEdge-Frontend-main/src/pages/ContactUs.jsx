import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import PageHero from '../components/shared/PageHero';

const contactInfo = [
  { icon: Phone, title: 'Phone', details: ['+1 (555) 123-4567', '+1 (555) 987-6543'], accent: 'bg-blue-500/10 text-blue-600' },
  { icon: Mail, title: 'Email', details: ['info@dentalcare.com', 'appointments@dentalcare.com'], accent: 'bg-primary/10 text-primary' },
  { icon: MapPin, title: 'Location', details: ['123 Dental Street, Suite 100', 'New York, NY 10001'], accent: 'bg-purple-500/10 text-purple-600' },
];

const officeHours = [
  { day: 'Monday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Tuesday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Wednesday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Thursday', hours: '8:00 AM - 7:00 PM' },
  { day: 'Friday', hours: '8:00 AM - 5:00 PM' },
  { day: 'Saturday', hours: '9:00 AM - 2:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const validateForm = () => {
    const newErrors = {};
    const trimmedName = formData.name.trim();
    if (!trimmedName) newErrors.name = 'Name is required';
    else if (trimmedName.length > 100) newErrors.name = 'Name must be less than 100 characters';

    const trimmedEmail = formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) newErrors.email = 'Email is required';
    else if (!emailRegex.test(trimmedEmail)) newErrors.email = 'Please enter a valid email address';
    else if (trimmedEmail.length > 255) newErrors.email = 'Email must be less than 255 characters';

    const trimmedPhone = formData.phone.trim();
    if (trimmedPhone && !/^[\d\s\-+()]{7,20}$/.test(trimmedPhone)) newErrors.phone = 'Please enter a valid phone number';

    const trimmedSubject = formData.subject.trim();
    if (!trimmedSubject) newErrors.subject = 'Subject is required';
    else if (trimmedSubject.length > 200) newErrors.subject = 'Subject must be less than 200 characters';

    const trimmedMessage = formData.message.trim();
    if (!trimmedMessage) newErrors.message = 'Message is required';
    else if (trimmedMessage.length > 2000) newErrors.message = 'Message must be less than 2000 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  // ── BACKEND INTEGRATED ──────────────────────────────────────────────────────
  const handleSubmit = async e => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      console.log(' Frontend API URL:', import.meta.env.VITE_API_URL);
      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        // Map server-side express-validator errors back to fields
        if (data.errors && Array.isArray(data.errors)) {
          const serverErrors = {};
          data.errors.forEach(err => { serverErrors[err.path] = err.msg; });
          setErrors(serverErrors);
        }
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('Contact form error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  // ───────────────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background">
      <main>
        <PageHero
          title="Get In Touch"
          subtitle="We're here to answer your questions and schedule your appointment. Reach out to us today!"
        />

        <section className="relative z-20 mt-20">
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
            {contactInfo.map((info, index) => (
              <motion.div key={info.title} variants={itemVariants} whileHover={{ y: -8, scale: 1.015 }}
                className="group h-full bg-card rounded-2xl p-8 flex flex-col justify-between shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
                <div>
                  <motion.div initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }} transition={{ delay: 0.2 + index * 0.1, type: 'spring' }}
                    className={`mb-6 w-16 h-16 rounded-2xl ${info.accent} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                    <info.icon className="w-8 h-8" />
                  </motion.div>
                  <h3 className="mb-4 text-xl font-bold text-foreground transition-colors group-hover:text-primary">{info.title}</h3>
                  <div className="space-y-1.5">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-sm md:text-base text-muted-foreground transition-colors group-hover:text-foreground">{detail}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="py-16 md:py-24 px-4 bg-secondary/30">
          <div className="mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
                  <span className="text-primary font-bold text-sm uppercase tracking-wider">Send a Message</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">We'd Love to Hear From You</h2>
                </motion.div>

                <motion.form onSubmit={handleSubmit} className="bg-card rounded-3xl p-8 md:p-10 shadow-xl space-y-6"
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.6 }}>

                  {/* ── Success Banner ── */}
                  {submitStatus === 'success' && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 bg-green-500/10 text-green p-4 rounded-xl">
                      <CheckCircle className="w-5 h-5" />
                      <span>Thank you! Your message has been sent successfully.</span>
                    </motion.div>
                  )}

                  {/* ── Error Banner (NEW) ── */}
                  {submitStatus === 'error' && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 bg-red-500/10 text-red-600 p-4 rounded-xl">
                      <AlertCircle className="w-5 h-5" />
                      <span>Something went wrong. Please try again or call us directly.</span>
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 h-full gap-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                      <Label htmlFor="name" className="text-foreground font-medium mb-2 block">Full Name *</Label>
                      <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe"
                        className={`h-12 ${errors.name ? 'border-red-500 focus-visible:ring-red-500' : ''}`} />
                      {errors.name && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.name}</p>}
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.35 }}>
                      <Label htmlFor="email" className="text-foreground font-medium mb-2 block">Email Address *</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="john@example.com"
                        className={`h-12 ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`} />
                      {errors.email && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.email}</p>}
                    </motion.div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
                      <Label htmlFor="phone" className="text-foreground font-medium mb-2 block">Phone Number</Label>
                      <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 123-4567"
                        className={`h-12 ${errors.phone ? 'border-red-500 focus-visible:ring-red-500' : ''}`} />
                      {errors.phone && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.phone}</p>}
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.45 }}>
                      <Label htmlFor="subject" className="text-foreground font-medium mb-2 block">Subject *</Label>
                      <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Appointment Request"
                        className={`h-12 ${errors.subject ? 'border-red-500 focus-visible:ring-red-500' : ''}`} />
                      {errors.subject && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.subject}</p>}
                    </motion.div>
                  </div>

                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
                    <Label htmlFor="message" className="text-foreground font-medium mb-2 block">Your Message *</Label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange}
                      placeholder="Tell us how we can help you..." rows={5}
                      className={`resize-none ${errors.message ? 'border-red-500 focus-visible:ring-red-500' : ''}`} />
                    {errors.message && <p className="text-red-500 text-sm mt-1 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.message}</p>}
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.55 }}>
                    <Button type="submit" disabled={isSubmitting}
                      className="w-full h-14 text-lg font-semibold rounded-xl bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/20">
                      {isSubmitting ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-6 h-6 rounded-full" />
                      ) : (
                        <>Send Message<Send className="w-5 h-5 ml-2" /></>
                      )}
                    </Button>
                  </motion.div>
                </motion.form>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                  className="bg-card rounded-3xl px-6 py-8 mt-10 shadow-xl">
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, type: 'spring' }}
                      className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Clock className="w-7 h-7 text-primary" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">Office Hours</h3>
                      <p className="text-muted-foreground">We're here when you need us</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {officeHours.map((item, index) => (
                      <motion.div key={item.day} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.05 }} whileHover={{ x: 5, backgroundColor: 'hsl(var(--primary) / 0.05)' }}
                        className={`flex justify-between items-center py-3 px-4 rounded-xl transition-all duration-300 ${item.day === 'Sunday' ? 'text-muted-foreground' : 'text-foreground'}`}>
                        <span className="font-medium">{item.day}</span>
                        <span className={item.day === 'Sunday' ? 'text-red-500' : 'text-primary font-semibold'}>{item.hours}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          <div className="w-full mx-auto mt-20 px-4 grid gap-10 lg:grid-cols-[3fr_1fr] items-stretch">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.01 }} className="bg-green text-white rounded-3xl shadow-xl flex flex-col items-center justify-center text-center px-10 py-16 overflow-hidden">
              <h3 className="text-3xl md:text-4xl font-bold mb-3">Emergency Dental Care</h3>
              <p className="text-white/80 mb-6">Dental emergencies can't wait. Call us for immediate assistance.</p>
              <motion.a href="tel:+15551234567" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 bg-white text-green px-8 py-4 rounded-full font-bold transition-colors hover:bg-white/90">
                <Phone className="w-5 h-5" />+1 (555) 123-4567
              </motion.a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="group relative rounded-3xl overflow-hidden shadow-xl h-[280px] lg:h-full">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80" alt="Map location placeholder"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
              <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
                className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 text-white mb-1">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="font-semibold text-sm">123 Dental Street</span>
                </div>
                <p className="text-white/80 text-xs">New York, NY 10001</p>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="mt-3 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium transition-colors hover:bg-primary/90">
                  Get Directions
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4">
          <div className="mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Visit Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">Our Modern Facility</h2>
            </motion.div>
            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6">
              {[
                { src: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&q=80', title: 'Reception Area' },
                { src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80', title: 'Treatment Room' },
                { src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80', title: 'Advanced Equipment' },
              ].map((image) => (
                <motion.div key={image.title} variants={itemVariants} whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative rounded-2xl overflow-hidden shadow-lg h-64">
                  <img src={image.src} alt={image.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                  <motion.div initial={{ opacity: 0, y: 20 }} whileHover={{ opacity: 1, y: 0 }}
                    className="absolute bottom-0 left-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <h4 className="text-white font-semibold text-lg">{image.title}</h4>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ContactUs;