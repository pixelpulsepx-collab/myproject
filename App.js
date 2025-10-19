import React, { useState, useEffect } from 'react';
import { Star, Send, User, Mail, Phone, MapPin, X, Instagram, Facebook, Linkedin, MessageCircle, ChevronRight } from 'lucide-react';

export default function PixelPulsePortfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentText, setCurrentText] = useState(0);
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      comment: "Outstanding work! Sarfi's design elevated our brand identity.",
      date: "2024-10-15"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      rating: 5,
      comment: "Creative genius! The logo design exceeded all expectations.",
      date: "2024-10-10"
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: ''
  });

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [showAnimation, setShowAnimation] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(null);
  const [showContactSuccess, setShowContactSuccess] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showVisionModal, setShowVisionModal] = useState(false);

  const animatedTexts = [
    "I am a Graphic Designer",
    "I am a Brand Strategist",
    "I am a Creative Thinker",
    "I am a Visual Artist"
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % animatedTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [animatedTexts]);

  // Get data from localStorage or use defaults
  const getPortfolioItems = () => {
    const adminWorks = JSON.parse(localStorage.getItem('portfolioWorks'));
    if(adminWorks && adminWorks.length > 0) {
      return adminWorks;
    }
    
    return [
      { 
        id: 1, 
        category: 'branding', 
        title: 'Tech Startup Logo', 
        image: 'https://images.unsplash.com/photo-1626785774625-0b1c2c4eab67?w=800',
        description: 'Complete brand identity system for a technology startup, including logo design, color palette, and brand guidelines.',
        client: 'TechVision Inc.',
        year: '2024'
      },
      { 
        id: 2, 
        category: 'branding', 
        title: 'Coffee Brand Identity', 
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800',
        description: 'Artisanal coffee brand identity with packaging design and marketing materials.',
        client: 'Brew & Bean',
        year: '2024'
      },
      { 
        id: 3, 
        category: 'web', 
        title: 'E-commerce Website', 
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
        description: 'Modern e-commerce platform with intuitive user experience and conversion-focused design.',
        client: 'ShopEase',
        year: '2024'
      },
      { 
        id: 4, 
        category: 'web', 
        title: 'Portfolio Website Design', 
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
        description: 'Clean and minimal portfolio website showcasing creative work with smooth animations.',
        client: 'Creative Studio',
        year: '2023'
      },
      { 
        id: 5, 
        category: 'print', 
        title: 'Magazine Layout', 
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800',
        description: 'Editorial design for lifestyle magazine with modern typography and visual hierarchy.',
        client: 'Style Magazine',
        year: '2024'
      },
      { 
        id: 6, 
        category: 'print', 
        title: 'Business Cards', 
        image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800',
        description: 'Premium business card design with embossed details and luxury finish.',
        client: 'Executive Suite',
        year: '2023'
      },
      { 
        id: 7, 
        category: 'social', 
        title: 'Instagram Campaign', 
        image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800',
        description: 'Social media campaign design with engaging visuals and consistent brand messaging.',
        client: 'Fashion Forward',
        year: '2024'
      },
      { 
        id: 8, 
        category: 'social', 
        title: 'Social Media Pack', 
        image: 'https://images.unsplash.com/photo-1611926653670-e532c0f5c3a8?w=800',
        description: 'Complete social media template pack for consistent brand presence across platforms.',
        client: 'Digital Nomads',
        year: '2024'
      },
      { 
        id: 9, 
        category: 'branding', 
        title: 'Restaurant Branding', 
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
        description: 'Full restaurant branding including menu design, signage, and interior graphics.',
        client: 'Taste & Co.',
        year: '2023'
      },
      { 
        id: 10, 
        category: 'web', 
        title: 'Landing Page Design', 
        image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800',
        description: 'High-converting landing page with compelling copy and strategic call-to-actions.',
        client: 'StartupX',
        year: '2024'
      },
      { 
        id: 11, 
        category: 'print', 
        title: 'Poster Series', 
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
        description: 'Event poster series with bold typography and dynamic compositions.',
        client: 'Music Festival',
        year: '2024'
      },
      { 
        id: 12, 
        category: 'social', 
        title: 'Facebook Ad Campaign', 
        image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8ef2c293?w=800',
        description: 'Performance-driven ad creatives optimized for engagement and conversions.',
        client: 'GrowthCo',
        year: '2023'
      }
    ];
  };

  const getCategories = () => {
    const adminCategories = JSON.parse(localStorage.getItem('portfolioCategories'));
    if(adminCategories && adminCategories.length > 0) {
      return [
        { id: 'all', name: 'All Work' },
        ...adminCategories.map(cat => ({
          id: cat,
          name: cat.charAt(0).toUpperCase() + cat.slice(1)
        }))
      ];
    }
    return [
      { id: 'all', name: 'All Work' },
      { id: 'branding', name: 'Branding' },
      { id: 'web', name: 'Web Design' },
      { id: 'print', name: 'Print Design' },
      { id: 'social', name: 'Social Media' }
    ];
  };

  const getSiteSettings = () => {
    const settings = JSON.parse(localStorage.getItem('siteSettings'));
    return settings || {
      siteTitle: 'PIXELPULSE',
      heroSubtitle: 'by Sarfi Ahmed',
      aboutText: ''
    };
  };

  const getLogo = () => {
    return localStorage.getItem('siteLogo') || null;
  };

  const portfolioItems = getPortfolioItems();
  const categories = getCategories();
  const siteSettings = getSiteSettings();

  const filteredPortfolio = activeCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const handleReviewSubmit = () => {
    if (!formData.name || !formData.email || !formData.comment) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    const newReview = {
      id: Date.now(),
      name: formData.name,
      rating: formData.rating,
      comment: formData.comment,
      date: new Date().toISOString().split('T')[0],
      isNew: true
    };

    setSubmittedReview(newReview);
    setShowAnimation(true);

    setTimeout(() => {
      setReviews([newReview, ...reviews]);
      setShowAnimation(false);
      setSubmittedReview(null);
      setFormData({ name: '', email: '', rating: 5, comment: '' });
    }, 2000);
  };

  const handleContactSubmit = () => {
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Save to localStorage
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    const newMessage = {
      id: Date.now(),
      name: contactForm.name,
      email: contactForm.email,
      phone: contactForm.phone,
      message: contactForm.message,
      date: new Date().toLocaleDateString()
    };
    messages.push(newMessage);
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    setShowContactSuccess(true);
    setTimeout(() => {
      setShowContactSuccess(false);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={`star-${i}`}
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-400'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            transform: translateY(-10px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.4s ease-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }
        
        @keyframes slideInFromLeft {
          from {
            transform: translateX(-20px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideInFromRight {
          from {
            transform: translateX(20px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slideInFromLeft {
          animation: slideInFromLeft 0.6s ease-out forwards;
        }
        
        .animate-slideInFromRight {
          animation: slideInFromRight 0.6s ease-out forwards;
        }
      `}</style>
      
      {/* Apple-style Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-2xl border-b border-gray-800/50 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-7 h-7 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg transform group-hover:scale-110 transition-transform"></div>
              <span className="text-lg font-medium tracking-tight">{siteSettings.siteTitle}</span>
            </a>
            <div className="hidden md:flex space-x-8 text-sm font-normal">
              <a href="#home" className="text-gray-300 hover:text-white transition-colors">Home</a>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors">About Me</a>
              <a href="#portfolio" className="text-gray-300 hover:text-white transition-colors">Portfolio</a>
              <a href="#reviews" className="text-gray-300 hover:text-white transition-colors">Reviews</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-28 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-semibold tracking-tight mb-6 animate-slideIn">
            {siteSettings.siteTitle}
          </h1>
          <p className="text-xl md:text-2xl font-light text-gray-400 mb-8">
            {siteSettings.heroSubtitle}
          </p>
          
          {/* Animated Text */}
          <div className="h-16 mb-6 flex items-center justify-center">
            <h2 className="text-2xl md:text-4xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-pulse">
              {animatedTexts[currentText]}
            </h2>
          </div>
          
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Creating exceptional design experiences that inspire and elevate brands.
          </p>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-16 px-6 bg-zinc-950/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-semibold text-center mb-12">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xl text-gray-400 leading-relaxed">
                Hi, I'm <span className="text-white font-medium">Sarfi Ahmed</span>, a passionate graphic designer 
                with over 8 years of experience in creating compelling visual identities and digital experiences.
              </p>
              <p className="text-lg text-gray-500 leading-relaxed">
                {siteSettings.aboutText || 'I specialize in brand identity, web design, and visual communication. My approach combines strategic thinking with creative execution to deliver designs that not only look beautiful but also drive results.'}
              </p>
              <div className="pt-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                  <span className="text-gray-400">8+ Years Experience</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                  <span className="text-gray-400">150+ Projects Completed</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full"></div>
                  <span className="text-gray-400">50+ Happy Clients</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 flex items-center justify-center border border-gray-800">
                <User className="w-32 h-32 text-gray-700" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Section */}
      <section id="portfolio" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-semibold text-center mb-12">Portfolio</h2>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                    : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredPortfolio.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedProject(item)}
                className="group relative aspect-square overflow-hidden rounded-xl bg-zinc-900 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-3">
                    <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">
                      {categories.find(c => c.id === item.category)?.name}
                    </p>
                    <h3 className="text-sm font-medium">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-6 animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-zinc-900 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-500 scale-100 animate-scaleIn border border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 bg-black/80 rounded-full flex items-center justify-center hover:bg-black transition-colors z-10 backdrop-blur-sm"
                aria-label="Close project modal"
              >
                <X className="w-6 h-6" />
              </button>
              
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 md:h-96 lg:h-[500px] object-cover rounded-t-3xl"
                loading="lazy"
              />
              
              <div className="p-6 md:p-8 lg:p-12">
                <div className="mb-6">
                  <p className="text-sm uppercase tracking-wider text-gray-500 mb-2">
                    {categories.find(c => c.id === selectedProject.category)?.name}
                  </p>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">{selectedProject.title}</h3>
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-zinc-800">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Client</p>
                    <p className="text-lg font-medium">{selectedProject.client}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Year</p>
                    <p className="text-lg font-medium">{selectedProject.year}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Vision & Mission Modal */}
      {showVisionModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setShowVisionModal(false)}
        >
          <div 
            className="bg-zinc-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800 animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-zinc-900 border-b border-gray-800 p-6 flex items-center justify-between z-10">
              <h2 className="text-3xl font-semibold">Vision & Mission</h2>
              <button
                onClick={() => setShowVisionModal(false)}
                className="w-10 h-10 bg-black/80 rounded-full flex items-center justify-center hover:bg-black transition-colors"
                aria-label="Close vision modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 space-y-8 text-gray-400">
              <div>
                <h3 className="text-3xl font-semibold text-white mb-4">Our Vision</h3>
                <p className="leading-relaxed text-lg">
                  To be a globally recognized design studio that transforms brands and businesses through 
                  innovative, creative, and strategic visual solutions. We envision a world where every brand 
                  has access to world-class design that tells their unique story and connects with their audience.
                </p>
              </div>

              <div className="border-t border-zinc-800 pt-8">
                <h3 className="text-3xl font-semibold text-white mb-4">Our Mission</h3>
                <p className="leading-relaxed text-lg mb-6">
                  At PixelPulse, our mission is to deliver exceptional design experiences that inspire, 
                  engage, and drive results. We are committed to:
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-base">Creating innovative and strategic designs that elevate brands and tell compelling stories</span>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-base">Collaborating closely with clients to understand their goals and exceed expectations</span>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-base">Combining strategic thinking with creative excellence to deliver measurable business results</span>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-base">Staying at the forefront of design trends and technology to provide cutting-edge solutions</span>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-base">Building long-term relationships based on trust, transparency, and exceptional service</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-zinc-800 pt-8">
                <h3 className="text-2xl font-semibold text-white mb-4">Our Core Values</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-zinc-800/50 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Creativity</h4>
                    <p className="text-sm">We believe in pushing boundaries and thinking outside the box to create unique solutions.</p>
                  </div>
                  <div className="bg-zinc-800/50 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Excellence</h4>
                    <p className="text-sm">We strive for excellence in every project, attention to detail is our hallmark.</p>
                  </div>
                  <div className="bg-zinc-800/50 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Collaboration</h4>
                    <p className="text-sm">We work as partners with our clients, valuing their input and feedback throughout the process.</p>
                  </div>
                  <div className="bg-zinc-800/50 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">Innovation</h4>
                    <p className="text-sm">We embrace new ideas and technologies to stay ahead of industry trends.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setShowTermsModal(false)}
        >
          <div 
            className="bg-zinc-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800 animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-zinc-900 border-b border-gray-800 p-6 flex items-center justify-between z-10">
              <h2 className="text-3xl font-semibold">Terms & Conditions</h2>
              <button
                onClick={() => setShowTermsModal(false)}
                className="w-10 h-10 bg-black/80 rounded-full flex items-center justify-center hover:bg-black transition-colors"
                aria-label="Close terms modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 space-y-8 text-gray-400">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">1. Agreement to Terms</h3>
                <p className="leading-relaxed">
                  By accessing and using PixelPulse's services, you agree to be bound by these Terms and Conditions. 
                  If you disagree with any part of these terms, you may not access our services.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">2. Services</h3>
                <p className="leading-relaxed mb-4">
                  PixelPulse provides graphic design services including but not limited to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Brand identity and logo design</li>
                  <li>Web design and digital graphics</li>
                  <li>Print design and marketing materials</li>
                  <li>Social media content creation</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">3. Project Timeline</h3>
                <p className="leading-relaxed">
                  Project timelines are agreed upon before commencement. While we strive to meet all deadlines, 
                  delays may occur due to circumstances beyond our control. We will communicate any delays promptly.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">4. Payment Terms</h3>
                <p className="leading-relaxed">
                  A 50% deposit is required before project commencement. The remaining balance is due upon project 
                  completion and before final file delivery. Payment methods and schedules will be outlined in the project agreement.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">5. Intellectual Property</h3>
                <p className="leading-relaxed">
                  Upon full payment, clients receive full rights to the final approved designs. PixelPulse retains 
                  the right to display completed work in our portfolio unless otherwise agreed.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">6. Revisions</h3>
                <p className="leading-relaxed">
                  Each project includes a specified number of revision rounds. Additional revisions beyond the 
                  agreed amount will incur additional charges.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">7. Cancellation Policy</h3>
                <p className="leading-relaxed">
                  Clients may cancel projects with written notice. Deposits are non-refundable. Work completed 
                  up to the cancellation point will be charged accordingly.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setShowPrivacyModal(false)}
        >
          <div 
            className="bg-zinc-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800 animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-zinc-900 border-b border-gray-800 p-6 flex items-center justify-between z-10">
              <h2 className="text-3xl font-semibold">Privacy Policy</h2>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="w-10 h-10 bg-black/80 rounded-full flex items-center justify-center hover:bg-black transition-colors"
                aria-label="Close privacy modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8 space-y-8 text-gray-400">
              <div>
                <p className="text-lg leading-relaxed mb-6">
                  Last updated: October 19, 2025
                </p>
                <p className="leading-relaxed">
                  At PixelPulse, we take your privacy seriously. This Privacy Policy explains how we collect, 
                  use, and protect your personal information.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Information We Collect</h3>
                <p className="leading-relaxed mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Project requirements and preferences</li>
                  <li>Payment and billing information</li>
                  <li>Communications between you and PixelPulse</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">How We Use Your Information</h3>
                <p className="leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process transactions and send related information</li>
                  <li>Send you technical notices and support messages</li>
                  <li>Respond to your comments and questions</li>
                  <li>Communicate about projects, services, and promotional offers</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Information Sharing</h3>
                <p className="leading-relaxed">
                  We do not sell, trade, or rent your personal information to third parties. We may share 
                  your information only in the following circumstances: with your consent, to comply with 
                  legal obligations, or to protect our rights and safety.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Data Security</h3>
                <p className="leading-relaxed">
                  We implement appropriate security measures to protect your personal information. However, 
                  no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Your Rights</h3>
                <p className="leading-relaxed">
                  You have the right to access, update, or delete your personal information at any time. 
                  Contact us at sarfi@pixelpulse.design to exercise these rights.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Cookies</h3>
                <p className="leading-relaxed">
                  We use cookies to improve your experience on our website. You can control cookie settings 
                  through your browser preferences.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white mb-4">Contact Us</h3>
                <p className="leading-relaxed">
                  If you have questions about this Privacy Policy, please contact us at sarfi@pixelpulse.design
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <section id="reviews" className="py-16 px-6 bg-zinc-950/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-semibold text-center mb-12">Client Reviews</h2>
          
          {/* Animation Overlay */}
          {showAnimation && submittedReview && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-3xl p-12 max-w-md text-center space-y-6 animate-scaleIn">
                <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-semibold">Review Submitted</h3>
                <p className="text-blue-100">Thank you for your feedback</p>
              </div>
            </div>
          )}

          {/* Review Form */}
          <div className="max-w-2xl mx-auto mb-16 bg-zinc-900 rounded-3xl p-8 md:p-12 border border-gray-800">
            <h3 className="text-2xl font-semibold mb-8">Share Your Experience</h3>
            <div className="space-y-6">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Your Name"
                className="w-full px-6 py-4 bg-black border border-zinc-800 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
              />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Email Address"
                className="w-full px-6 py-4 bg-black border border-zinc-800 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
              />
              <div>
                <div className="flex gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={`rating-star-${star}`}
                      onClick={() => setFormData({...formData, rating: star})}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= formData.rating
                            ? 'fill-yellow-500 text-yellow-500'
                            : 'text-zinc-700 hover:text-zinc-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
                placeholder="Your Review"
                rows="5"
                className="w-full px-6 py-4 bg-black border border-zinc-800 rounded-xl focus:outline-none focus:border-purple-500 transition-colors resize-none"
              />
              <button
                onClick={handleReviewSubmit}
                disabled={!formData.name || !formData.email || !formData.comment}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium py-4 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
              >
                Submit Review
              </button>
            </div>
          </div>

          {/* Reviews List - Auto Scroll Animation */}
          <div className="max-w-6xl mx-auto overflow-hidden">
            <style>{`
              @keyframes autoScroll {
                0% {
                  transform: translateX(0);
                }
                100% {
                  transform: translateX(calc(-100% - 1rem));
                }
              }
              
              .auto-scroll-container {
                display: flex;
                gap: 1rem;
                animation: autoScroll 20s linear infinite;
              }
              
              .auto-scroll-container:hover {
                animation-play-state: paused;
              }
            `}</style>
            <div className="auto-scroll-container">
              {[...reviews, ...reviews].map((review, index) => (
                <div
                  key={`${review.id}-${index}`}
                  className="flex-shrink-0 w-80 bg-zinc-900 rounded-xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-base font-medium">{review.name}</h4>
                      <p className="text-xs text-gray-500">{review.date}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Help Center Section */}
      <section id="help" className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-semibold text-center mb-12">Help Center</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <div className="bg-zinc-900 rounded-2xl p-6 border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-sm">?</div>
                  How do I start a project?
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Simply fill out our contact form with your project details, or email us directly at 
                  sarfi@pixelpulse.design. We'll respond within 24 hours to discuss your requirements.
                </p>
              </div>

              <div className="bg-zinc-900 rounded-2xl p-6 border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-sm">?</div>
                  What is your typical turnaround time?
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Turnaround time varies by project complexity. Logo designs typically take 5-7 days, 
                  while complete brand identities may take 2-4 weeks. We'll provide a detailed timeline during consultation.
                </p>
              </div>

              <div className="bg-zinc-900 rounded-2xl p-6 border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-blue-500 rounded-lg flex items-center justify-center text-sm">?</div>
                  What file formats will I receive?
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  You'll receive all source files including AI, PSD, PDF, PNG, and JPG formats. 
                  We ensure you have everything needed for both print and digital use.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-zinc-900 rounded-2xl p-6 border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-sm">?</div>
                  Do you offer package deals?
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Yes! We offer bundled packages for brand identity (logo + business cards + letterhead), 
                  social media packages, and more. Contact us for custom package pricing.
                </p>
              </div>

              <div className="bg-zinc-900 rounded-2xl p-6 border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center text-sm">?</div>
                  Can I request revisions?
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Absolutely! Each project includes multiple revision rounds. We work closely with you 
                  to ensure the final design exceeds your expectations.
                </p>
              </div>

              <div className="bg-zinc-900 rounded-2xl p-6 border border-gray-800">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-red-500 rounded-lg flex items-center justify-center text-sm">?</div>
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  We accept bank transfers, PayPal, and major credit cards. A 50% deposit is required 
                  to start, with the balance due upon completion.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl p-8 md:p-12 border border-purple-500/20 text-center">
            <h3 className="text-2xl font-semibold mb-4">Still Need Help?</h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our support team is here to help you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg"
              >
                Contact Support
              </a>
              <a
                href="mailto:sarfi@pixelpulse.design"
                className="px-8 py-3 bg-zinc-900 text-white font-medium rounded-xl hover:bg-zinc-800 transition-all border border-gray-800"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-zinc-950/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-semibold text-center mb-12">Get in Touch</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Let's Create Together</h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Have a project in mind? I'd love to hear about it. 
                  Get in touch and let's make something amazing.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-gray-800">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">sarfi@pixelpulse.design</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-gray-800">
                    <Phone className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">+94 77 123 4567</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center border border-gray-800">
                    <MapPin className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-medium">Colombo, Sri Lanka</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-8 border border-gray-800">
              {showContactSuccess && (
                <div className="mb-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400 text-center animate-slideIn">
                  Message sent successfully! ✓
                </div>
              )}
              
              <div className="space-y-4">
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  placeholder="Your Name"
                  className="w-full px-6 py-4 bg-black border border-zinc-800 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                />
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  placeholder="Email Address"
                  className="w-full px-6 py-4 bg-black border border-zinc-800 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                />
                <input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                  placeholder="Phone Number (Optional)"
                  className="w-full px-6 py-4 bg-black border border-zinc-800 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
                />
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  placeholder="Tell me about your project"
                  rows="5"
                  className="w-full px-6 py-4 bg-black border border-zinc-800 rounded-xl focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
                <button
                  onClick={handleContactSubmit}
                  disabled={!contactForm.name || !contactForm.email || !contactForm.message}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium py-4 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg"></div>
                <h3 className="text-lg font-semibold">{siteSettings.siteTitle}</h3>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Creating exceptional design experiences that inspire and elevate brands.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-4 text-gray-400 uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Home</a></li>
                <li><a href="#about" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />About Me</a></li>
                <li><a href="#portfolio" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Portfolio</a></li>
                <li><a href="#reviews" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Reviews</a></li>
                <li><a href="#contact" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-4 text-gray-400 uppercase tracking-wider">Company</h4>
              <ul className="space-y-3">
                <li><button onClick={() => setShowVisionModal(true)} className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Vision & Mission</button></li>
                <li><button onClick={() => setShowTermsModal(true)} className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Terms & Conditions</button></li>
                <li><button onClick={() => setShowPrivacyModal(true)} className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Privacy Policy</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-4 text-gray-400 uppercase tracking-wider">Support</h4>
              <ul className="space-y-3 mb-6">
                <li><a href="#contact" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Contact Details</a></li>
                <li><a href="#help" className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1 group"><ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />Help Center</a></li>
              </ul>
              
              <h4 className="text-sm font-semibold mb-4 text-gray-400 uppercase tracking-wider">Follow Us</h4>
              <div className="flex gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300 border border-gray-800 hover:border-transparent group">
                  <Instagram className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 transition-all duration-300 border border-gray-800 hover:border-transparent group">
                  <Facebook className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 transition-all duration-300 border border-gray-800 hover:border-transparent group">
                  <Linkedin className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </a>
                <a href="https://wa.me/94743434583" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-green-500 hover:to-green-600 transition-all duration-300 border border-gray-800 hover:border-transparent group">
                  <MessageCircle className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-900">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                © 2025 {siteSettings.siteTitle} by Sarfi Ahmed. All rights reserved.
              </p>
              <div className="flex gap-6 text-xs text-gray-600">
                <button onClick={() => setShowPrivacyModal(true)} className="hover:text-gray-400 transition-colors">
                  Privacy Policy
                </button>
                <span className="text-gray-800">|</span>
                <button onClick={() => setShowTermsModal(true)} className="hover:text-gray-400 transition-colors">
                  Terms & Conditions
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}