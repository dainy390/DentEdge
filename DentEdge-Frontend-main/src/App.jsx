import { Routes, Route, Navigate, useLocation } from "react-router-dom";



/* Layout Components */
import Navbar from "./components/partials/Navbar";
import Footer from "./components/partials/Footer";

import DoctorLayout from "./components/Layout/doctor/DoctorLayout";
import ProtectedRoute from "./components/routes/ProtectedRoute";

import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import DoctorPatients from "./pages/doctor/DoctorPatients";
import DoctorSchedule from "./pages/doctor/DoctorSchedule";
import DoctorPricing from "./pages/doctor/DoctorPricing";


/* Auth Pages */
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

/* Main Pages */
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Facilities from "./pages/Facilities";
import Gallery from "./pages/Gallery";
import FAQ from "./pages/FAQ";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";
import Testimonials from "./pages/Testimonials";
import VirtualTour from "./pages/VirtualTour";
import Tips from "./pages/Tips";
import Booking from "./pages/Booking";
import Tourisim from "./pages/Tourisim";

/* Service Pages */
import DentalImplants from "./pages/DentalImplants";
import TeethWhitening from "./pages/TeethWhitening";
import Bridges from "./pages/Bridges";
import Smile from "./pages/Smile";
import Kid from "./pages/Kid";
import Braces from "./pages/Braces";
import AdvancedGumTreatment from "./pages/AdvancedGumTreatment";
import RootCanal from "./pages/RootCanal";
import Reshaping from "./pages/Reshaping";

/* Blog */
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import PatientForm from "./components/PatientForm";


const App = () => {
  const location = useLocation();
  const isDoctorPortal = location.pathname.startsWith("/doctor");

  return (
    <>
      {!isDoctorPortal && <Navbar />}

      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/patientform" element={<PatientForm />} />

        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/virtual-tour" element={<VirtualTour />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/tourisim" element={<Tourisim />} />

        {/* Service Pages */}
        <Route path="/dental-implants" element={<DentalImplants />} />
        <Route path="/reshaping" element={<Reshaping />} />
        <Route path="/teeth-whitening" element={<TeethWhitening />} />
        <Route path="/root-canal" element={<RootCanal />} />
        <Route path="/bridges" element={<Bridges />} />
        <Route path="/smile" element={<Smile />} />
        <Route path="/kid" element={<Kid />} />
        <Route path="/braces" element={<Braces />} />
        <Route
          path="/advanced-gum-treatment"
          element={<AdvancedGumTreatment />}
        />
           

        {/* Blog */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
     
       <Route
        path="/doctor"
        element={
          <ProtectedRoute role="doctor">
            <DoctorLayout />
          </ProtectedRoute>
        }
      >
    <Route index element={<Navigate to="/doctor/dashboard" replace />} />

    <Route
        path="dashboard"
        element={<DoctorDashboard />}
    />

    <Route
        path="appointments"
        element={<DoctorAppointments />}
    />

    <Route
        path="patients"
        element={<DoctorPatients />}
    />

    <Route
        path="schedule"
        element={<DoctorSchedule />}
    />

    <Route
        path="pricing"
        element={<DoctorPricing />}
    />
</Route>
      </Routes>

      {!isDoctorPortal && <Footer />}
    </>
  );
};

export default App;
