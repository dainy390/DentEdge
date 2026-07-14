import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, FileText, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, isBefore, startOfToday } from 'date-fns';
import PageHero from '../components/shared/PageHero';
import SectionHeading from '../components/shared/SectionHeading';
import { useToast } from '../hooks/use-toast';
import { Link } from "react-router-dom";
const Booking = () => {
  const { toast } = useToast();
  const today = startOfToday();

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    services: [],
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const toggleService = (service) => {
    setFormData(prev => {
      const alreadySelected = prev.services.includes(service);

      return {
        ...prev,
        services: alreadySelected
          ? prev.services.filter(s => s !== service)
          : [...prev.services, service]
      };
    });

    if (errors.services) {
      setErrors(prev => ({ ...prev, services: '' }));
    }
  };

  const services = [
    'General Checkup',
    'Dental Cleaning',
    'Teeth Whitening',
    'Dental Implants',
    'Root Canal Treatment',
    'Braces Consultation',
    'Smile Makeover',
    'Kids Dentistry',
    'Emergency Care'
  ];

  const timeSlots = [
    { time: '09:00 AM', available: true },
    { time: '09:30 AM', available: true },
    { time: '10:00 AM', available: false },
    { time: '10:30 AM', available: true },
    { time: '11:00 AM', available: true },
    { time: '11:30 AM', available: false },
    { time: '02:00 PM', available: true },
    { time: '02:30 PM', available: true },
    { time: '03:00 PM', available: true },
    { time: '03:30 PM', available: false },
    { time: '04:00 PM', available: true },
    { time: '04:30 PM', available: true },
  ];

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth)
  });

  const previousMonth = () => {
    const prev = subMonths(currentMonth, 1);
    if (!isBefore(endOfMonth(prev), today)) {
      setCurrentMonth(prev);
    }
  };
  const isPastTimeSlot = (slotTime) => {
    if (!selectedDate || !isToday(selectedDate)) return false;
    const now = new Date();
    const [time, period] = slotTime.split(" ");
    let [hours, minutes] = time.split(":").map(Number);

    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    const slotDateTime = new Date(selectedDate);
    slotDateTime.setHours(hours, minutes);

    return slotDateTime < now;
  };
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const handleDateSelect = (day) => {
    if (!isBefore(day, today)) {
      setSelectedDate(day);
      setSelectedTime(null);
    }
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length > 50) {
      newErrors.firstName = 'First name must be less than 50 characters';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length > 50) {
      newErrors.lastName = 'Last name must be less than 50 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-\+\(\)]{10,20}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (formData.services.length === 0) {
      newErrors.services = 'Please select at least one service';
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

   toast({
  title: "Appointment Booked!",
  description: `Your appointment for ${formData.services.join(', ')} is confirmed on ${format(selectedDate, 'MMMM d, yyyy')} at ${selectedTime}.`,
});

    setCurrentStep(4);
    setIsSubmitting(false);
  };

  const canProceedToStep2 = selectedDate && selectedTime;
  const canProceedToStep3 = canProceedToStep2;

  return (
    <div className="min-h-screen bg-background">

      <PageHero
        title="Book an Appointment"
        subtitle="Schedule your visit with our expert dental team. Choose a convenient date and time that works best for you."
      />

      {/* Progress Steps */}
      <section className="py-8 bg-accent/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${currentStep >= step
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border border-green/80 text-muted-foreground'
                  } ${currentStep === step ? 'ring-4 ring-primary/30' : ''}`}>
                  {currentStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                </div>
                {step < 3 && (
                  <div className={`w-16 sm:w-24 h-1 mx-2 rounded ${currentStep > step ? 'bg-primary' : 'bg-border'
                    }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-8 sm:gap-16 mt-4 text-sm">
            <span className={currentStep >= 1 ? 'text-primary font-medium' : 'text-muted-foreground'}>Date & Time</span>
            <span className={currentStep >= 2 ? 'text-primary font-medium' : 'text-muted-foreground'}>Service</span>
            <span className={currentStep >= 3 ? 'text-primary font-medium' : 'text-muted-foreground'}>Details</span>
          </div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-6">

          {/* Step 1: Date & Time Selection */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Calendar */}
                <div className="bg-card rounded-2xl shadow-lg border border-green/80 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-card-foreground flex items-center gap-2">
                      <CalendarIcon className="w-5 h-5 text-primary" />
                      Select Date
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={previousMonth}
                        className="p-2 rounded-lg hover:bg-accent transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="font-medium text-card-foreground min-w-[140px] text-center">
                        {format(currentMonth, 'MMMM yyyy')}
                      </span>
                      <button
                        onClick={nextMonth}
                        className="p-2 rounded-lg hover:bg-accent transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay() }).map((_, i) => (
                      <div key={`empty-${i}`} />
                    ))}
                    {days.map((day) => {
                      const isPast = isBefore(day, today);
                      const isSelected = selectedDate && isSameDay(day, selectedDate);
                      const isTodayDate = isToday(day);

                      return (
                        <button
                          key={day.toString()}
                          onClick={() => handleDateSelect(day)}
                          disabled={isPast}
                          className={`
                            aspect-square rounded-lg text-sm font-medium transition-all
                            ${isPast ? 'text-muted-foreground/40 cursor-not-allowed' : 'hover:bg-primary/10 cursor-pointer'}
                            ${isSelected ? 'bg-primary text-primary-foreground hover:bg-primary' : ''}
                            ${isTodayDate && !isSelected ? 'ring-2 ring-primary/50' : ''}
                            ${!isSameMonth(day, currentMonth) ? 'text-muted-foreground/40' : 'text-card-foreground'}
                          `}
                        >
                          {format(day, 'd')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="bg-card rounded-2xl shadow-lg border border-green/80 p-6">
                  <h3 className="text-xl font-semibold text-card-foreground flex items-center gap-2 mb-6">
                    <Clock className="w-5 h-5 text-primary" />
                    Select Time
                  </h3>

                  {selectedDate ? (
                    <>
                      <p className="text-muted-foreground mb-4">
                        Available slots for {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                      </p>
                      <div className="grid grid-cols-3 gap-3">
                        {timeSlots.map((slot) => {
                          const pastTime = isPastTimeSlot(slot.time);
                          const isDisabled = !slot.available || pastTime;

                          return (
                            <button
                              key={slot.time}
                              type="button"
                              onClick={() => !isDisabled && handleTimeSelect(slot.time)}
                              disabled={isDisabled}
                              className={`
        py-3 px-4 rounded-lg text-sm font-medium transition-all
        ${isDisabled
                                  ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-60'
                                  : selectedTime === slot.time
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-accent text-foreground hover:bg-primary/10 hover:text-primary'
                                }
      `}
                            >
                              {slot.time}
                            </button>
                          );
                        })}

                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-64 text-muted-foreground">
                      <p>Please select a date first</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={!canProceedToStep2}
                  className={`px-8 py-3 rounded-full font-medium transition-all ${canProceedToStep2
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                >
                  Continue to Service Selection
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Service Selection */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-card rounded-2xl shadow-lg border border-green/80 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-6">Select a Service</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  {services.map((service) => {
                    const isSelected = formData.services.includes(service);

                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`p-4 rounded-xl text-left transition-all border ${isSelected
                          ? 'bg-primary/10 border-primary text-primary'
                          : 'bg-accent/50 border-green/80 hover:border-primary/50 text-foreground'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
                              }`}
                          >
                            {isSelected && (
                              <CheckCircle className="w-4 h-4 text-primary-foreground" />
                            )}
                          </div>
                          <span className="font-medium">{service}</span>
                        </div>
                      </button>
                    );
                  })}

                </div>

                {errors.service && (
                  <p className="text-destructive text-sm mt-4">{errors.service}</p>
                )}
              </div>

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-8 py-3 rounded-full font-medium border border-green/80 bg-card text-foreground hover:bg-accent transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => {
                    if (formData.services.length > 0) {
                      setCurrentStep(3);
                    } else {
                      setErrors({ service: 'Please select a service' });
                    }
                  }}
                  className="px-8 py-3 rounded-full font-medium bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all"
                >
                  Continue to Details
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Patient Information */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-card rounded-2xl shadow-lg border border-green/80 p-8">
                <h3 className="text-xl font-semibold text-card-foreground mb-6">Your Information</h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        First Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          maxLength={50}
                          className={`w-full pl-12 pr-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.firstName ? 'border-destructive' : 'border-green/80'
                            }`}
                          placeholder="John"
                        />
                      </div>
                      {errors.firstName && <p className="text-destructive text-sm mt-1">{errors.firstName}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Last Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          maxLength={50}
                          className={`w-full pl-12 pr-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.lastName ? 'border-destructive' : 'border-green/80'
                            }`}
                          placeholder="Doe"
                        />
                      </div>
                      {errors.lastName && <p className="text-destructive text-sm mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        maxLength={100}
                        className={`w-full pl-12 pr-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.email ? 'border-destructive' : 'border-green/80'
                          }`}
                        placeholder="john.doe@email.com"
                      />
                    </div>
                    {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        maxLength={20}
                        className={`w-full pl-12 pr-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.phone ? 'border-destructive' : 'border-green/80'
                          }`}
                        placeholder="+1 (234) 567-8900"
                      />
                    </div>
                    {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Additional Notes (Optional)
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        maxLength={500}
                        rows={4}
                        className="w-full pl-12 pr-4 py-3 rounded-lg border border-green/80 bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                        placeholder="Any specific concerns or requests..."
                      />
                    </div>
                  </div>

                  {/* Appointment Summary */}
                  <div className="bg-accent/50 rounded-xl p-6 mt-8">
                    <h4 className="font-semibold text-foreground mb-4">Appointment Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span className="font-medium text-foreground">{selectedDate && format(selectedDate, 'MMMM d, yyyy')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time:</span>
                        <span className="font-medium text-foreground">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Service:</span>
                        <span className="font-medium text-foreground">{formData.services.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-8 py-3 rounded-full font-medium border border-green/80 bg-card text-foreground hover:bg-accent transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-8 py-3 rounded-full font-medium bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Booking...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto text-center"
            >
              <div className="bg-card rounded-2xl shadow-lg border border-green/80 p-12">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-card-foreground mb-4">Booking Confirmed!</h2>
                <p className="text-muted-foreground mb-8">
                  Thank you for scheduling your appointment. We've sent a confirmation email to <span className="font-medium text-foreground">{formData.email}</span>.
                </p>

                <div className="bg-accent/50 rounded-xl p-6 mb-8 text-left">
                  <h4 className="font-semibold text-foreground mb-4 text-center">Appointment Details</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Patient:</span>
                      <span className="font-medium text-foreground">{formData.firstName} {formData.lastName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-medium text-foreground">{selectedDate && format(selectedDate, 'EEEE, MMMM d, yyyy')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-medium text-foreground">{selectedTime}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block mb-2">Services:</span>
                      <div className="flex flex-wrap gap-2 justify-end">
                        {formData.services.map((service) => (
                          <span
                            key={service}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/"
                    className="px-8 py-3 rounded-full font-medium border border-green/80 bg-card text-foreground hover:bg-accent transition-all"
                  >
                    Back to Home
                  </Link>
                  <button
                    onClick={() => {
                      setCurrentStep(1);
                      setSelectedDate(null);
                      setSelectedTime(null);
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        services: [], 
                        notes: ''
                      });

                    }}
                    className="px-8 py-3 rounded-full font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

    </div>
  );
};

export default Booking;