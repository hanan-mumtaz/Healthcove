import React, { useEffect, useState, useContext, useCallback } from 'react';
import { 
  Apple, Carrot, ChefHat, Clock, Instagram, Linkedin, Mail, 
  MessageCircle, Twitter, Users, Menu, X, Baby, Activity, Moon, 
  User as UserIcon, Star 
} from 'lucide-react';
// ✅ UPDATED: HashRouter is now imported and aliased as Router
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import Logos from './assets/images/IMG_55225s.png'; // Double check this path points to your logo file

import Services from './pages/Services';
import About from './pages/About';
import Blog from './pages/Blog';
import logo from './assets/images/logo.png';
import ParticleBackground from './components/ParticleBackground';
import SingleBlog from './pages/SingleBlog';
import ServiceDetail from './pages/ServiceDetail';
import Contact from './pages/Contact';
import SignIn from './pages/signin';
import SignUp from './pages/signup';
import AdminLayout from './components/AdminLayout';
import AdminBlogs from './Admin/AdminBlog';
import AdminDashboard from './Admin/AdminDashboard';
import AdminAppointments from './Admin/AdminAppointments';
import AdminServices from './Admin/AdminServices';
import { AuthProvider, useAuth } from './Authenticator/AuthContext';
import { GoogleOAuthProvider } from '@react-oauth/google';
import AuthContext from "./Authenticator/AuthContext";
import AuthSuccess from './pages/AuthSuccess';
import Calculators from './pages/Calculators';
import BookingSuccess from './pages/BookingSucess'; 
import Profile from './pages/MyProfile';
import ReviewsPage from './pages/ReviewsPage';
import API from './services/api';
import AdminProfile from './Admin/AdminProfile';
import ManageReviews from './Admin/ManageReviews';
import ChatBot from './components/ChatBot';
import MealPlanner from './pages/MealPlanner';
import AppointmentScheduling from './pages/AppointmentScheduling';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import LegalPage from './pages/LegalPage';
import Unsubscribe from './pages/Unsubscribe';
import AdminMessages from './Admin/AdminMessages';

/* --- SCROLL TO TOP HELPER --- */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

const FEATURES = Object.freeze([
  {
    icon: <Baby className="w-12 h-12 text-Lg" />,
    title: "Pregnancy Nutrition",
    description: "Maternal & child nutrition plans for a healthy start in life."
  },
  {
    icon: <Activity className="w-12 h-12 text-Lg" />,
    title: "PCOS & Women's Health",
    description: "Hormonal balance plans designed specifically for Pakistani women."
  },
  {
    icon: <Moon className="w-12 h-12 text-Lg" />,
    title: "Prophetic Medicine",
    description: "Sunnah-based healing integrated with modern nutritional science."
  }
]);

const FeatureCard = React.memo(({ icon, title, description }) => (
  <div className="p-8 rounded-2xl bg-white/70 backdrop-blur-sm blur-mobile shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center md:text-left">
    <div className="mb-4 flex justify-center md:justify-start">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-slate-900">{description}</p>
  </div>
));

/* --- HOME PAGE --- */
const Home = React.memo(function Home() {
const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    const fetchHomeReviews = async () => {
      try {
        const res = await API.get('/reviews');
        const approved = res.data.filter((r: any) => r.status === 'approved');
        setReviews(approved.slice(0, 6));
      } catch (err) {
        console.error("Failed to fetch reviews", err);
      }
    };
    fetchHomeReviews();
  }, []);

  return (
    <>
      <ParticleBackground />
      <section className="relative min-h-screen flex items-center pt-24 md:pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 md:space-y-8 text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Areej | Empowering 
                <span className="bg-gradient-to-r from-Mg to-Lg bg-clip-text text-transparent block md:inline">
                  {" "}Pakistani Women
                </span>
                {" "}Through Nutrition
              </h1>
              <p className="text-lg md:text-xl text-Mg font-medium">
                Specialized in Pregnancy, PCOS, and Prophetic Medicine. Start your journey to a healthier lifestyle today.
              </p>
              <Link
                to="/bookconsultation"
                className="bg-gradient-to-r from-Mg to-Lg text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 w-full md:w-auto inline-block text-center"
              >
                Book Consultation
              </Link>
            </div>
<div className="relative mt-6 mb-6 md:mt-0 flex justify-center md:justify-start md:ml-28">
  <div className="group relative w-72 sm:w-80 md:w-[373px]">
    {/* Upper-mid right sunlight bloom hugging the arch */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-14 -right-3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(240,253,244,0.32)_0%,rgba(167,243,208,0.12)_42%,transparent_70%)] blur-2xl"
    />
    {/* Offset architectural shadow cast down-left (away from upper-right light) */}
    <div
      aria-hidden="true"
      className="absolute inset-0 -translate-x-2 translate-y-2 rounded-t-full rounded-b-[2rem] border border-white/15 bg-[#123830]/14 transition-all duration-500 ease-out group-hover:-translate-x-1.5 group-hover:translate-y-1.5"
    />

    {/* Main Portrait Container */}
    <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem] border border-t-white/75 border-r-white/60 border-l-[#123830]/35 border-b-[#123830]/30 bg-[#47796e] shadow-[-12px_14px_26px_-14px_rgba(8,32,27,0.38)]">
      <img
        src="https://res.cloudinary.com/dnkaadogz/image/upload/c_fill,g_face,q_auto:best,f_auto/v1796392947/output-onlinepngtools_7_oeyxux.png"
        alt="Areej Nutritionist"
        crossOrigin="anonymous"
        decoding="async"
        className="w-full h-[437px] sm:h-[477px] object-cover object-[center_25%] [backface-visibility:hidden] [transform:translateZ(0)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {/* Natural upper-mid right sunlight pool + diagonal wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_91%_13%,rgba(255,253,242,0.24)_0%,rgba(255,253,242,0.07)_36%,transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(255,253,242,0.14)_0%,transparent_48%,rgba(15,46,39,0.28)_100%)]"
      />

      {/* Asymmetric bottom-left shadow pocket (leaves bottom-right sunlit, grounds the pill) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_96%,rgba(12,38,32,0.48)_0%,rgba(12,38,32,0.16)_42%,transparent_72%)]"
      />

      {/* Crisp inner hairline rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-[2rem] ring-1 ring-inset ring-white/20"
      />
    </div>

    {/* Glassmorphic Credential Pill seated naturally in the lower-left shadow zone */}
    {/* Glassmorphic Credential Pill seated in the lower-right */}
<div className="absolute -bottom-5 -right-4 sm:-right-6 flex items-center gap-3 rounded-2xl border border-t-white/40 border-r-white/30 border-l-[#0c2620]/50 border-b-[#0c2620]/40 bg-[#10332b]/88 px-4 py-3 text-white shadow-[-10px_12px_22px_-10px_rgba(6,24,20,0.42)] backdrop-blur-xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-bl from-emerald-200/25 to-emerald-500/10 border border-t-emerald-200/45 border-r-emerald-200/35 border-l-emerald-200/15 border-b-emerald-200/15 text-emerald-200">
    <svg
      width="18"
      height="18"
      className="h-[18px] w-[18px] shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
      />
    </svg>
  </div>
  <div className="pr-1">
    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300/95">
      Certified Nutritionist
    </p>
    <p className="text-[13px] font-medium tracking-tight text-white/95">
      PCOS, Pregnancy &amp; Sunnah Diet
    </p>
  </div>
</div>
  </div>
</div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white/30 backdrop-blur-sm blur-mobile">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 relative">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
      Client <span className="text-Lg">Success Stories</span>
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {reviews.length > 0 ? (
        reviews.map((rev: any) => (
          <div key={rev._id} className="p-6 rounded-2xl bg-white/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-Mg/20 flex items-center justify-center text-Mg font-bold border border-white">
                {rev.picture ? (
                  <img 
                    src={rev.picture} 
                    alt={rev.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <span>{rev.name?.charAt(0)}</span>
                )}
              </div>
              <div className="ml-4">
                <h4 className="font-semibold">{rev.name}</h4>
                <div className="flex text-yellow-500">
                  {[...Array(Number(rev.rating || 5))].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 italic">"{rev.comment}"</p>
          </div>
        ))
      ) : (
        <p className="col-span-full text-center text-slate-900 italic">Be the first to share your journey!</p>
      )}
    </div>
    <div className="text-center mt-12">
      <Link to="/reviews" className="text-Mg font-semibold hover:underline">
        View all testimonials →
      </Link>
    </div>
  </div>
</section>
    </>
  );
});

/* --- NAVIGATION --- */
const Navigation = ({ isScrolled, isMobileMenuOpen, toggleMobileMenu, setIsMobileMenuOpen }) => {
  const { user, logout, loading } = useAuth();
  
  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 blur-mobile ${
        isScrolled || isMobileMenuOpen ? 'bg-white/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
            <img loading="lazy" src={logo} alt="HealthCove Logo" className="w-30 h-12 object-contain" />
          </Link>

          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-Dg hover:text-Mg font-medium transition-colors">Home</Link>
            <Link to="/services" className="text-Dg hover:text-Mg font-medium transition-colors">Services</Link>
            <Link to="/about" className="text-Dg hover:text-Mg font-medium transition-colors">About</Link>
            <Link to="/blog" className="text-Dg hover:text-Mg font-medium transition-colors">Blog</Link>
            <Link to="/contact" className="text-Dg hover:text-Mg font-medium transition-colors">Contact</Link>
            <Link to="/calculators" className="text-Dg hover:text-Mg font-medium transition-colors">Calculators</Link>
            <Link to="/meal-planner" className="text-Dg hover:text-Mg font-medium transition-colors">Meal Planner</Link>
            <Link to="/appointments" className="text-Dg hover:text-Mg font-medium transition-colors">Book Appointment</Link>
            
            {loading ? (
              <div className="w-20 h-8 bg-gray-200/50 animate-pulse rounded-full"></div>
            ) : user ? (
              <>
                {user.role === 'admin' ? (
                  <>
                    <Link to="/admin" className="text-Dg hover:text-Mg font-medium transition-colors">Dashboard</Link>
                    <button onClick={logout} className="px-5 py-2 bg-Mg text-white rounded-full hover:bg-Dg transition-colors shadow-md">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/profile" className="flex items-center text-Dg hover:text-Mg font-medium transition-colors">
                       <UserIcon className="w-5 h-5 mr-1" />
                       <span>My Profile</span>
                    </Link>
                    <button onClick={logout} className="px-5 py-2 bg-Mg text-white rounded-full hover:bg-Dg transition-colors shadow-md">
                      Logout
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <Link to="/signup" className="text-Dg hover:text-Mg font-medium">Sign Up</Link>
                <Link to="/signin" className="px-5 py-2 bg-Mg text-white rounded-full hover:bg-Dg transition-colors shadow-md">
                  Sign In
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="p-2">
              {isMobileMenuOpen ? <X className="w-6 h-6 text-Dg" /> : <Menu className="w-6 h-6 text-Dg" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl blur-mobile absolute top-16 left-0 w-full shadow-lg border-t border-gray-100">
          <div className="px-4 pt-4 pb-6 space-y-4 flex flex-col items-center">
            <Link to="/" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">Home</Link>
            <Link to="/services" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">Services</Link>
            <Link to="/about" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">About</Link>
            <Link to="/blog" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">Blog</Link>
            <Link to="/contact" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">Contact</Link>
            <Link to="/calculators" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">Calculators</Link>
            <Link to="/meal-planner" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">Meal Planner</Link>
            <Link to="/appointments" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg hover:text-Mg">Book Appointment</Link>
            <div className="w-full border-t border-gray-200 my-2"></div>
            {user ? (
              <div className="flex flex-col items-center space-y-4 w-full">
                {user.role === 'admin' ? (
                  <>
                    <Link to="/admin" onClick={toggleMobileMenu} className="text-lg font-bold text-Mg">Admin Dashboard</Link>
                    <button onClick={() => { logout(); toggleMobileMenu(); }} className="text-lg font-medium text-red-500">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/profile" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg">My Profile</Link>
                    <button onClick={() => { logout(); toggleMobileMenu(); }} className="text-lg font-medium text-red-500">
                      Logout
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="flex flex-col space-y-3 w-full items-center">
                <Link to="/signin" onClick={toggleMobileMenu} className="text-lg font-medium text-Dg">Sign In</Link>
                <Link to="/signup" onClick={toggleMobileMenu} className="px-6 py-2 bg-gradient-to-r from-Mg to-Lg text-white rounded-full text-lg w-full text-center">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

/* --- MAIN APP --- */
function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const subscribe = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setSubmitting(true); setNotice('');
    try {
      const response = await API.post('/contact/newsletter', { email });
      setNotice(response.data.message); setEmail('');
    } catch (error: any) { setNotice(error.response?.data?.message || 'Subscription could not be saved. Try again.'); }
    finally { setSubmitting(false); }
  };
  return <form onSubmit={subscribe} className="flex flex-col space-y-3">
    <input type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="Email Address" aria-label="Newsletter email" className="w-full p-3 bg-white/40 rounded-xl text-sm border focus:ring-2 focus:ring-Mg text-slate-900 outline-none shadow-inner placeholder-slate-700" />
    <button disabled={submitting} className="bg-Mg text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-slate-900 shadow-lg transition-all active:scale-95 disabled:opacity-50">{submitting ? 'Subscribing…' : 'Subscribe Now'}</button>
    {notice && <p role="status" className="text-xs text-slate-800">{notice}</p>}
  </form>;
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => setIsScrolled(window.scrollY > 50), []);
  const toggleMobileMenu = useCallback(() => setIsMobileMenuOpen(prev => !prev), []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Preload reviews, services, and blogs on app startup
  useEffect(() => {
    const preloadData = async () => {
      try {
        // Preload reviews
        await API.get('/reviews?t=' + Date.now());
        // Preload services
        await API.get('/services?public=true&t=' + Date.now());
        // Preload blogs
        await API.get('/blogs?public=true&t=' + Date.now());
      } catch (err) {
        // Silently fail - data will load on demand if preload fails
        console.log('Preload completed');
      }
    };
    preloadData();
  }, []);

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <AuthProvider>
        {/* ✅ HashRouter is used here via the aliased Router import */}
        <Router>
          <ScrollToTop />
          <AppContent 
            isScrolled={isScrolled}
            isMobileMenuOpen={isMobileMenuOpen}
            toggleMobileMenu={toggleMobileMenu}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
        </Router>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

const AppContent = ({ isScrolled, isMobileMenuOpen, toggleMobileMenu, setIsMobileMenuOpen }) => {
  const location = useLocation();
  const { user, loading } = useAuth();
  const isAdminPath = location.pathname.startsWith('/admin');

  // Close mobile menu and reset scroll on location change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, setIsMobileMenuOpen]);

if (loading) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      {/* Perspective wrapper for the 3D depth effect */}
      <div style={{ perspective: '1000px' }} className="mb-0">
        <img 
          src={Logos} 
          alt="HealthCove Loading..." 
          className="w-36 h-36 animate-logo-flip drop-shadow-2xl"
        />
      </div>
      {/* Loading text with dots animation */}
      <div className="flex items-center ">
        <div className="flex gap-2">
          <span className="w-2 h-2 bg-Mg rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
          <span className="w-2 h-2 bg-Mg rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
          <span className="w-2 h-2 bg-Mg rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
        </div>
      </div>
    </div>
  );
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-indigo-50 relative overflow-hidden">
      <div className="animated-background" />

      {!isAdminPath && (
        <Navigation 
          isScrolled={isScrolled} 
          isMobileMenuOpen={isMobileMenuOpen} 
          toggleMobileMenu={toggleMobileMenu} 
          setIsMobileMenuOpen={setIsMobileMenuOpen} 
        />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/bookconsultation" element={<AppointmentScheduling />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/signin" />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/privacy" element={<LegalPage />} />
        <Route path="/terms" element={<LegalPage />} />
        <Route path="/unsubscribe" element={<Unsubscribe />} />
        <Route path="/auth-success" element={<AuthSuccess />} />
        <Route path="/calculators" element={<Calculators />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/meal-planner" element={<MealPlanner />} />
        <Route path="/appointments" element={<AppointmentScheduling />} />
        
        <Route path="/admin" element={user?.role === 'admin' ? <AdminLayout /> : <Navigate to="/" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="blogs" element={<AdminBlogs />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="reviews" element={<ManageReviews />} />
          <Route path="messages" element={<AdminMessages />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {!isAdminPath && <ChatBot />}

      {!isAdminPath && (
        <footer className="bg-white/10 text-slate-900 py-16 backdrop-blur-sm border-t border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 items-start text-left">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center -mt-2 h-10"> 
                  <img loading="lazy" src={logo} alt="HealthCove" className="w-40 h-auto object-contain object-left" />
                </div>
                <p className="text-sm leading-relaxed max-w-[240px]">
                  Empowering Pakistani women through science-backed and Sunnah-inspired nutrition.
                </p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold mb-6 text-Dg tracking-tight">Quick Links</h3>
                <ul className="space-y-3 text-sm font-medium text-Dg">
                  <li><Link to="/about" className="hover:text-Mg">About Us</Link></li>
                  <li><Link to="/services" className="hover:text-Mg">Services</Link></li>
                  <li><Link to="/blog" className="hover:text-Mg">Blog</Link></li>
                  <li><Link to="/contact" className="hover:text-Mg">Contact</Link></li>
                  <li><Link to="/privacy" className="hover:text-Mg">Privacy Policy</Link></li>
                  <li><Link to="/terms" className="hover:text-Mg">Terms &amp; Health Disclaimer</Link></li>
                </ul>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold mb-6 text-Dg tracking-tight">Get in Touch</h3>
                <div className="space-y-4 text-sm">
                  <a href="mailto:contact@healthcove.com" className="flex items-center space-x-3 group">
                    <div className="p-2 bg-white/20 rounded-lg group-hover:bg-Mg group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="group-hover:text-Mg">dn.areejfatima.1@gmail.com</span>
                  </a>
                  <a href="https://wa.me/923491526911" className="flex items-center space-x-3 group">
                    <div className="p-2 bg-white/20 rounded-lg group-hover:bg-Mg group-hover:text-white transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <span className="group-hover:text-Mg">+92 349 152 6911</span>
                  </a>
                </div>
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold mb-6 text-Dg tracking-tight">Newsletter</h3>
                <p className="text-sm text-slate-900 mb-5">Join 500+ women for weekly health tips.</p>
                <FooterNewsletter />
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm">
              <p>&copy;{new Date().getFullYear()} HealthCove. Empowering Pakistani Women Through Nutrition.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
