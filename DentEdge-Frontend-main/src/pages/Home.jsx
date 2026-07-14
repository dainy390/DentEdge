
import HeroCarousel from '../components/Home/HeroCarousel';
import WelcomeSection from '../components/Home/WelcomeSection';
import ServicesSection from '../components/Home/ServicesSection';
import WhyChooseUs from '../components/Home/WhyChooseUs';
import QuickLinksSection from '../components/Home/QuickLinksSection';
import CTASection from '../components/Home/CTASection';
const Home = () => {
  return (
    <div className="flex flex-col items-center">
     <main>
        <HeroCarousel />
        <WelcomeSection />
        <ServicesSection />
        <WhyChooseUs />
        <QuickLinksSection />
        <CTASection />
      </main>
    </div>
  );
};

export default Home;
