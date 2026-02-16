import React, { useState, useEffect } from 'react';
import QuoteForm from './components/QuoteForm';
import AdminDashboard from './components/AdminDashboard';
import { Truck, Phone, Package, ShieldCheck, Clock, MapPin, Menu, X, Star, Mail, ChevronDown, ChevronUp } from 'lucide-react';

// Contact Constants
const CONTACT_PHONE = "7827241982";
const CONTACT_EMAIL = "hometownpackersandmovers@gmail.com";
const WHATSAPP_LINK = `https://wa.me/91${CONTACT_PHONE}`;

type View = 'home' | 'admin-login' | 'admin-dashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [adminPassword, setAdminPassword] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showQuoteSuccess, setShowQuoteSuccess] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === '0987654321') { 
      setCurrentView('admin-dashboard');
      setAdminPassword('');
    } else {
      alert('Incorrect Password!');
    }
  };

  const handleQuoteSuccess = () => {
    setShowQuoteSuccess(true);
    setTimeout(() => setShowQuoteSuccess(false), 5000);
  };

  if (currentView === 'admin-dashboard') {
    return <AdminDashboard onLogout={() => setCurrentView('home')} />;
  }

  if (currentView === 'admin-login') {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Admin Access</h2>
            <p className="text-slate-500">Please verify your identity</p>
          </div>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
            >
              Login to Dashboard
            </button>
            <button
              type="button"
              onClick={() => setCurrentView('home')}
              className="w-full text-slate-500 hover:text-slate-700 text-sm font-medium py-2"
            >
              Back to Home
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-xs text-slate-400">Hint: password is '0987654321'</p>
          </div>
        </div>
      </div>
    );
  }

  // --- Main Website Layout ---

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* Navigation */}
      <nav className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <div 
                className="flex-shrink-0 flex items-center cursor-pointer" 
                onClick={() => setCurrentView('home')}
              >
                <div className="bg-blue-600 p-2 rounded-lg mr-2">
                  <Truck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-900 leading-none">Home Town</h1>
                  <span className="text-xs font-semibold text-blue-600 tracking-wider">PACKER & MOVERS</span>
                </div>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-slate-600 hover:text-blue-600 font-medium transition">Services</a>
              <a href="#about" className="text-slate-600 hover:text-blue-600 font-medium transition">Why Us</a>
              <a href="#quote" className="text-slate-600 hover:text-blue-600 font-medium transition">Get Quote</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full font-bold transition shadow-md">
                <Phone className="h-4 w-4" />
                <span>{CONTACT_PHONE}</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 hover:text-blue-600 p-2">
                {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-md">Services</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-md">Why Us</a>
              <a href="#quote" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-blue-600 hover:bg-blue-50 rounded-md">Get Quote</a>
              <a href={WHATSAPP_LINK} className="block px-3 py-3 text-base font-bold text-green-600 bg-green-50 rounded-md mt-2">
                WhatsApp: {CONTACT_PHONE}
              </a>
              <button onClick={() => { setIsMobileMenuOpen(false); setCurrentView('admin-login'); }} className="w-full text-left px-3 py-3 text-sm text-slate-400 mt-4 border-t">
                Admin Login
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-blue-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0 z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Trusted Packers and <br />
              <span className="text-orange-400">Movers Near Me</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-lg mx-auto md:mx-0">
              Your reliable partner for home shifting, office relocation, and local moving services in New Delhi and across India. 
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold px-8 py-4 rounded-lg shadow-lg transition transform hover:-translate-y-1 flex items-center justify-center"
              >
                Get Free Quote
              </a>
              <a 
                href={`tel:${CONTACT_PHONE}`}
                className="bg-white hover:bg-slate-100 text-blue-900 text-lg font-bold px-8 py-4 rounded-lg shadow-lg transition flex items-center justify-center"
              >
                <Phone className="h-5 w-5 mr-2" /> Call Now
              </a>
            </div>
          </div>
          
          <div className="md:w-1/2 w-full max-w-lg z-10 scroll-mt-24" id="quote">
            {showQuoteSuccess ? (
              <div className="bg-green-100 p-8 rounded-2xl shadow-xl text-center border-2 border-green-200">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-green-800 mb-2">Request Sent!</h3>
                <p className="text-green-700">Thank you for contacting us. We will call you shortly on your provided number.</p>
                <button 
                  onClick={() => setShowQuoteSuccess(false)}
                  className="mt-6 text-green-700 font-semibold hover:underline"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <QuoteForm onSuccess={handleQuoteSuccess} />
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold tracking-wider uppercase">What We Do</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Professional Packing & Moving Services</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">We offer comprehensive relocation solutions tailored to your needs, whether you are looking for local movers or intercity packers and movers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              icon={<Package className="h-8 w-8 text-blue-600" />}
              title="Home Shifting Services"
              desc="Expert household goods packing and moving. We ensure zero-damage delivery of your furniture, electronics, and fragile items."
            />
            <ServiceCard 
              icon={<Truck className="h-8 w-8 text-blue-600" />}
              title="Office Relocation"
              desc="Seamless office shifting services in New Delhi. Minimize downtime with our professional corporate moving solutions."
            />
            <ServiceCard 
              icon={<MapPin className="h-8 w-8 text-blue-600" />}
              title="Car Carrier Services"
              desc="Safe car and bike transportation in closed containers. Reliable vehicle relocation across all major Indian cities."
            />
            <ServiceCard 
              icon={<Clock className="h-8 w-8 text-blue-600" />}
              title="Warehousing & Storage"
              desc="Secure warehouse storage facility for your household goods. Short-term and long-term storage options available."
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-20 bg-slate-50 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1603519803131-7393e25b121e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Professional movers loading truck" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Why We Are The Best Packers and Movers Near You</h2>
              <p className="text-slate-600 mb-6">
                Searching for "packers and movers near me"? Home Town Packer and Movers is your trusted choice in New Delhi. We combine affordability with premium service quality.
              </p>
              <div className="space-y-6">
                <FeatureRow title="Verified Professional Staff" desc="Our team is trained, uniformed, and background-verified for your safety and peace of mind." />
                <FeatureRow title="On-Time Delivery Guarantee" desc="We value your time. We ensure punctual pickup and timely delivery for all local and intercity moves." />
                <FeatureRow title="Affordable Moving Rates" desc="Transparent pricing with no hidden charges. Get the best value for money for your relocation." />
                <FeatureRow title="24/7 Customer Support" desc={`Call or WhatsApp us anytime at ${CONTACT_PHONE} for real-time updates on your shipment.`} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Excellent for SEO */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-slate-500 mt-2">Common questions about our packing and moving services</p>
          </div>
          <div className="space-y-4">
            <FAQItem 
              question="How much do packers and movers cost in New Delhi?" 
              answer="The cost depends on the volume of goods and distance. For a local 1BHK move within New Delhi, prices typically start from ₹4,000. For intercity moves, costs vary based on distance. Contact us for a free, accurate quote." 
            />
            <FAQItem 
              question="Why should I hire professional packers and movers?" 
              answer="Professional movers and packers ensure the safety of your belongings using high-quality packing materials. We handle heavy lifting, loading, transport, and unloading, saving you time and protecting your goods from damage." 
            />
            <FAQItem 
              question="Do you provide insurance for goods transit?" 
              answer="Yes, Home Town Packer and Movers offers transit insurance to protect your valuable belongings against any unforeseen accidents during transportation." 
            />
             <FAQItem 
              question="How early should I book moving services?" 
              answer="We recommend booking at least 3-5 days in advance for local shifting and 7-10 days for intercity relocation to ensure slot availability." 
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Rahul Sharma" 
              location="Delhi to Mumbai"
              text="Excellent service! The team packed everything perfectly. Not a single scratch on my furniture. Highly recommended for anyone looking for movers and packers."
            />
            <TestimonialCard 
              name="Priya Patel" 
              location="Within Noida"
              text="Very professional behavior. They arrived on time and finished the shifting in 4 hours. Great job Home Town team."
            />
            <TestimonialCard 
              name="Amit Singh" 
              location="Gurgaon to Bangalore"
              text="Transported my car and household goods. Everything reached safely. The rates were also very competitive compared to other packers."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Truck className="h-6 w-6 text-blue-500 mr-2" />
                <span className="text-xl font-bold text-white">Home Town</span>
              </div>
              <p className="text-sm mb-4">
                Home Town Packer and Movers is a leading relocation company offering safe and reliable services for home shifting, office moving, and vehicle transport.
              </p>
              <p className="text-sm font-semibold text-slate-300">New Delhi, India</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-blue-500 transition">Home</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition">Services</a></li>
                <li><a href="#quote" className="hover:text-blue-500 transition">Get Quote</a></li>
                <li><a href="#about" className="hover:text-blue-500 transition">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center"><Phone className="h-4 w-4 mr-2" /> {CONTACT_PHONE}</li>
                <li className="flex items-center"><Mail className="h-4 w-4 mr-2" /> {CONTACT_EMAIL}</li>
                <li className="flex items-center"><span className="w-4 mr-2 text-center">📍</span> New Delhi, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>&copy; {new Date().getFullYear()} Home Town Packer and Movers. All rights reserved.</p>
            <button 
              onClick={() => setCurrentView('admin-login')} 
              className="mt-4 md:mt-0 text-slate-600 hover:text-slate-400"
            >
              Admin Login
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- Sub Components ---

const ServiceCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 hover:shadow-2xl transition duration-300 hover:-translate-y-1">
    <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

const FeatureRow: React.FC<{ title: string, desc: string }> = ({ title, desc }) => (
  <div className="flex items-start">
    <div className="flex-shrink-0">
      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 text-white font-bold">
        <CheckCircle className="h-5 w-5" />
      </div>
    </div>
    <div className="ml-4">
      <h4 className="text-lg font-bold text-slate-900">{title}</h4>
      <p className="text-slate-600">{desc}</p>
    </div>
  </div>
);

const FAQItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 bg-slate-50 hover:bg-slate-100 transition text-left"
      >
        <span className="font-semibold text-slate-800">{question}</span>
        {isOpen ? <ChevronUp className="h-5 w-5 text-slate-500" /> : <ChevronDown className="h-5 w-5 text-slate-500" />}
      </button>
      {isOpen && (
        <div className="p-4 bg-white border-t border-slate-100">
          <p className="text-slate-600 text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

const TestimonialCard: React.FC<{ name: string, location: string, text: string }> = ({ name, location, text }) => (
  <div className="bg-blue-800 p-8 rounded-2xl relative">
    <div className="absolute top-6 right-8 text-blue-600 opacity-30">
       <Star className="h-12 w-12 fill-current" />
    </div>
    <p className="text-blue-100 italic mb-6 relative z-10">"{text}"</p>
    <div>
      <h4 className="font-bold text-white">{name}</h4>
      <p className="text-blue-300 text-sm">{location}</p>
    </div>
  </div>
);

// Icon component needed for the success message
const CheckCircle: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default App;
