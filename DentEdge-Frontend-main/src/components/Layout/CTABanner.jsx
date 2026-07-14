import { Phone, Clock, MapPin } from 'lucide-react';

const CTABanner = () => {
  return (
    <div className="w-full bg-primary text-primary-foreground py-2">
      <div className=" mx-auto px-4 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm">
        <a 
          href="tel:+911234567890" 
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <Phone className="w-4 h-4" />
          <span>+91 123 456 7890</span>
        </a>
        
        <div className="hidden sm:flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
        </div>
        
        <div className="hidden md:flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>Connaught Place, New Delhi</span>
        </div>
      </div>
    </div>
  );
};

export default CTABanner;
