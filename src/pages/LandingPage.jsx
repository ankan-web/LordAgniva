import React, { useEffect, useRef, useState } from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
  FaWhatsapp,
} from 'react-icons/fa6';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Feather,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  NotebookPen,
  Target,
  ChevronUp,
  Menu,
  X,
  Calendar,
  ClipboardList,
} from 'lucide-react';

// Custom hook for scroll-triggered animations
const useScrollAnimation = (threshold = 0.15) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [threshold]);

  return [ref, isVisible];
};

const BengaliGuideLanding = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Refs for sections (for scrolling)
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const coursesRef = useRef(null);
  const notesRef = useRef(null);
  const testsRef = useRef(null);

  // Scroll animations for each major section
  const [statsRef, statsVisible] = useScrollAnimation();
  const [aboutSectionRef, aboutVisible] = useScrollAnimation();
  const [featuresRef, featuresVisible] = useScrollAnimation();
  const [ctaRef, ctaVisible] = useScrollAnimation();
  const [mockTestsSectionRef, mockTestsVisible] = useScrollAnimation();
  const [sisterRef, sisterVisible] = useScrollAnimation();

  // Handle scroll for back-to-top button and active section
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      const sections = [
        { id: 'home', ref: homeRef },
        { id: 'about', ref: aboutRef },
        { id: 'courses', ref: coursesRef },
        { id: 'notes', ref: notesRef },
        { id: 'tests', ref: testsRef },
      ];

      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = section.ref.current;
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/918777416211?text=Hello%2C%20I%20am%20interested%20in%20Bengali%20Guide%20study%20materials.', '_blank');
  };

  const openMockTestsWhatsApp = () => {
    window.open('https://wa.me/918777416211?text=Hello%2C%20I%20want%20to%20join%20the%20Bengali%20mock%20tests.%20Please%20share%20details.', '_blank');
  };

  const openYouTube = () => {
    window.open('https://youtube.com/@TheBengaliGuide', '_blank');
  };

  const openMathsRemedy = () => {
    window.open('https://youtube.com/@MathsRemedy', '_blank');
  };

  const openSampleNotes = () => {
    window.open('https://drive.google.com/drive/folders/sample-notes', '_blank');
  };

  // Laurel Wreath SVG Component
  const LaurelWreath = ({ className }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 35C9 30 5 22 5 15C5 12 6 9 8 7C6 10 5 13 6 16C8 23 13 29 19 33L15 35Z" fill="#f4cc44"/>
      <path d="M12 28C8 23 7 16 9 10C10 7 12 5 14 4C11 6 9 10 9 13C8 19 11 25 15 29L12 28Z" fill="#f4cc44"/>
      <path d="M20 37C17 37 13 36 10 34C11 35 15 36 18 36L20 37Z" fill="#f4cc44"/>
    </svg>
  );

  // Reusable Profile Image Component to keep code DRY between Mobile and Desktop placement
  const renderProfileImage = (extraClasses = "") => (
    <div className={`relative w-full mx-auto ${extraClasses}`}>
      {/* Outer decorative rings */}
      <div className="absolute inset-0 rounded-full border border-gray-700/50 scale-[1.12] sm:scale-[1.15]"></div>
      <div className="absolute inset-0 rounded-full border border-[#f4cc44]/20 scale-[1.06] sm:scale-[1.08]"></div>
      
      {/* Main Image Container */}
      <div className="relative rounded-full aspect-square border-4 border-[#111] overflow-hidden shadow-[0_0_40px_rgba(244,204,68,0.15)] ring-2 ring-[#f4cc44]">
        <img
          src="profile.png"
          alt="Mrs. Soma Chatterjee"
          className="w-full h-full object-cover object-top"
          onError={(e) => {
            e.target.src = "https://storage.googleapis.com/banani-generated-images/generated-images/c7f58955-31ad-4f75-877c-fc763ec3bf75.jpg";
          }}
        />
      </div>

      {/* Floating Dots Decoration */}
      <div className="absolute top-1/4 -left-4 sm:-left-6 w-2 h-2 bg-[#f4cc44] rounded-full"></div>
      <div className="absolute bottom-1/3 -right-2 sm:-right-4 w-2 h-2 bg-[#f4cc44] rounded-full"></div>

      {/* Floating WhatsApp Card */}
      <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 -translate-x-1/2 bg-white text-black flex items-center gap-3 sm:gap-4 px-4 py-3 sm:px-6 sm:py-4 rounded-[2rem] whitespace-nowrap shadow-2xl w-[95%] sm:w-auto cursor-pointer hover:scale-105 transition-transform" onClick={openWhatsApp}>
        <div className="bg-[#25D366]/10 p-1.5 sm:p-2 rounded-full shrink-0">
          <FaWhatsapp className="text-[#25D366] w-6 h-6 sm:w-8 sm:h-8" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[11px] sm:text-[13px] font-medium text-gray-600 leading-tight">Get PDF notes for</span>
          <span className="font-bold text-[14px] sm:text-[16px] leading-tight mb-0.5">ICSE, ISC & CBSE</span>
          <span className="text-[11px] sm:text-[13px] text-gray-500">WhatsApp at <span className="font-bold text-black flex items-center gap-1 inline-flex"><MessageCircle size={10} className="sm:w-3 sm:h-3" fill="currentColor"/> 8777416211</span></span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans bg-[#0a0a0a] text-[#f8fafc] min-h-screen antialiased overflow-x-hidden selection:bg-[#f4cc44] selection:text-[#0a0a0a]">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 py-3 md:py-5 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#ffffff10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => scrollToSection(homeRef)}>
            <img
              src="/logo.png"
              alt="The Bengali Guide logo"
              className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 object-contain shrink-0"
            />
            <span className="text-[14px] sm:text-[16px] md:text-[20px] font-bold tracking-widest uppercase font-serif whitespace-nowrap">The Bengali Guide</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-8 items-center">
            {[
              { label: 'Home', ref: homeRef, id: 'home' },
              { label: 'About', ref: aboutRef, id: 'about' },
              { label: 'Courses', ref: coursesRef, id: 'courses' },
              { label: 'Notes', ref: notesRef, id: 'notes' },
              { label: 'Mock Tests', ref: testsRef, id: 'tests' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.ref)}
                className={`text-sm tracking-wide font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-[#f4cc44]'
                    : 'text-[#a1a1aa] hover:text-[#f8fafc]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-[13px] sm:text-[14px] gap-2 bg-gradient-to-r from-[#ffd700] to-[#f4cc44] text-black hover:scale-105 transition-all duration-200 shadow-[0_0_15px_rgba(244,204,68,0.3)] whitespace-nowrap"
            >
              {/* <FaWhatsapp size={16} className="sm:w-[18px] sm:h-[18px]" /> */}
              <span className="hidden sm:inline">Contact Us</span>
              <span className="sm:hidden">Chat</span>
            </button>
            
            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center p-1.5 rounded-lg text-[#a1a1aa] hover:text-[#f8fafc]"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-[#ffffff10] overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? 'max-h-80 border-opacity-100' : 'max-h-0 border-opacity-0'
          }`}
        >
          <div className="px-4 py-4 flex flex-col gap-1">
            {['Home', 'About', 'Courses', 'Notes', 'Mock Tests'].map((label, idx) => {
              const refs = [homeRef, aboutRef, coursesRef, notesRef, testsRef];
              return (
                <button
                  key={label}
                  onClick={() => scrollToSection(refs[idx])}
                  className="text-left px-4 py-3 rounded-lg font-medium text-[#a1a1aa] hover:text-[#f4cc44] hover:bg-[#ffffff05]"
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header ref={homeRef} className="relative pt-28 pb-16 md:pt-40 md:pb-28 min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0a]">
        
        {/* Decorative Background Bengali Letters (Hidden on very small screens to reduce clutter) */}
        <div className="hidden sm:flex absolute inset-0 overflow-hidden pointer-events-none select-none z-0 flex-wrap gap-12 p-10 opacity-[0.03] text-white font-serif text-6xl md:text-8xl leading-[3]">
          {['অ', 'আ', 'ই', 'ঈ', 'উ', 'ঊ', 'ঋ', 'এ', 'ঐ', 'ও', 'ঔ', 'ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', 'ছ', 'জ', 'ঝ', 'ঞ', 'ট', 'ঠ', 'ড'].map((char, i) => (
            <span key={i} className="inline-block transform" style={{ rotate: `${Math.random() * 40 - 20}deg` }}>{char}</span>
          ))}
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Column: Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left mt-4 sm:mt-0 w-full">
            
            {/* Logo & Subtitle */}
            <div className="flex flex-col items-center lg:items-center mb-6 lg:ml-10">
              <img
                src="/logo.png"
                alt="The Bengali Guide logo"
                className=" w-50 h-50 sm:w-18 sm:h-18 md:w-70 md:h-70 object-contain"
              />
              <h2 className="text-white font-bold text-xl sm:text-2xl md:text-3xl tracking-[0.15em] mb-2 md:mb-3">THE BENGALI GUIDE</h2>
              <div className="flex items-center gap-2 md:gap-3 text-[#f4cc44] text-[8px] sm:text-[10px] md:text-xs font-semibold tracking-[0.1em] md:tracking-[0.15em] uppercase whitespace-nowrap">
                <span className="w-4 sm:w-8 md:w-12 h-[1px] bg-[#f4cc44]/60"></span>
                Master Bengali with easy & clear discussions
                <span className="w-4 sm:w-8 md:w-12 h-[1px] bg-[#f4cc44]/60"></span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-[32px] sm:text-5xl md:text-[60px] lg:text-[68px] leading-[1.15] md:leading-[1.1] font-bold tracking-tight mb-4">
              Master Bengali <span className="font-sans font-normal lowercase text-[28px] sm:text-[40px] md:text-[56px] align-middle">with</span><br />
              <span className="text-[#f4cc44]">Easy & Clear Discussions</span>
            </h1>

            {/* --- MOBILE ONLY PROFILE IMAGE (Placed right under the heading) --- */}
            {renderProfileImage("block lg:hidden max-w-[280px] sm:max-w-[360px] mt-8 mb-16 sm:mb-20")}

            {/* Subject Categories */}
            <p className="text-gray-300 text-[15px] sm:text-lg md:text-xl tracking-wide mb-6 md:mb-8 font-medium">
              Grammar <span className="mx-1.5 md:mx-2">•</span> Literature <span className="mx-1.5 md:mx-2">•</span> Writing <span className="mx-1.5 md:mx-2">•</span> Exam Strategies
            </p>

            {/* Board Pills */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2.5 sm:gap-3 md:gap-4 border border-gray-700/60 rounded-[2rem] px-4 sm:px-6 py-2.5 sm:py-3 mb-8 bg-black/30 backdrop-blur-sm">
              {['ICSE', 'ISC', 'CBSE', 'WBBSE', 'WBCHSE'].map((board, idx, arr) => (
                <React.Fragment key={board}>
                  <span className="font-bold tracking-wider text-[12px] sm:text-sm md:text-base text-gray-200">{board}</span>
                  {idx !== arr.length - 1 && <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#f4cc44]"></div>}
                </React.Fragment>
              ))}
            </div>

            {/* Feature Boxes */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-8 md:mb-10 w-full">
              {[
                { icon: Calendar, title: '25+ Years', desc: 'Teaching Experience' },
                { icon: FileText, title: 'PDF Notes', desc: 'Available' },
                { icon: ClipboardList, title: 'Mock Tests', desc: 'ICSE & ISC' },
              ].map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 sm:gap-3 border border-gray-700/60 bg-black/40 backdrop-blur-sm rounded-xl px-4 py-2.5 sm:px-5 sm:py-3.5 flex-1 min-w-[140px] sm:min-w-[170px] max-w-[200px] hover:border-[#f4cc44]/50 transition-colors">
                  <feat.icon className="text-[#f4cc44] w-6 h-6 sm:w-7 sm:h-7 shrink-0" strokeWidth={1.5} />
                  <div className="text-left">
                    <div className="font-bold text-white text-[13px] sm:text-[15px] leading-tight mb-0.5">{feat.title}</div>
                    <div className="text-[10px] sm:text-[12px] text-gray-400 font-medium leading-tight">{feat.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions & Trust Badge */}
            <div className="flex flex-col items-center lg:items-start gap-6 md:gap-8 w-full">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <button onClick={openYouTube} className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#ffd700] to-[#f4cc44] text-black font-bold px-6 sm:px-8 py-3.5 rounded-full text-[15px] sm:text-[16px] hover:scale-105 transition-transform shadow-[0_0_20px_rgba(244,204,68,0.2)]">
                  Start Learning <ArrowRight size={18} strokeWidth={2.5} />
                </button>
                <button onClick={() => scrollToSection(coursesRef)} className="w-full sm:w-auto border border-gray-500 text-white font-medium hover:border-white hover:bg-white/5 px-6 sm:px-8 py-3.5 rounded-full text-[15px] sm:text-[16px] transition-all">
                  Explore Courses
                </button>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.2em] text-gray-400 uppercase">
                <LaurelWreath className="w-5 h-5 sm:w-6 sm:h-6 transform -scale-x-100" />
                <span>Trusted by <span className="text-[#f4cc44]">58K+</span> Students</span>
                <LaurelWreath className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>
          </div>

          {/* Right Column: Profile Image (DESKTOP ONLY) */}
          {renderProfileImage("hidden lg:block max-w-[500px] lg:ml-auto")}

        </div>
      </header>

      {/* Stats Section */}
      <section
        ref={statsRef}
        className={`border-y border-[#1f1f1f] bg-[#0f0f0f] py-8 sm:py-10 md:py-12 transition-all duration-700 transform ${
          statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-8 text-center">
          {[
            { value: '57.9K+', label: 'Subscribers' },
            { value: '5.3M+', label: 'Total Views' },
            { value: '600+', label: 'Free Videos' },
            { value: '25+', label: 'Years Experience' },
          ].map((stat, idx) => (
            <div key={idx} className="rounded-xl border border-[#1f1f1f] bg-[#141414] py-4 sm:py-5 px-2 hover:border-[#f4cc44]/30 hover:scale-[1.02] transition-all">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 text-white">{stat.value}</div>
              <div className="text-[#a1a1aa] text-[11px] sm:text-xs md:text-sm uppercase tracking-wider font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-16 sm:py-20 md:py-28 bg-[#0a0a0a] scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div
            ref={aboutSectionRef}
            className={`text-center transition-all duration-700 transform ${aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#141414] border border-[#2a2a2a] text-[#f4cc44] text-[11px] sm:text-[12px] font-bold uppercase tracking-widest mb-5 md:mb-6">
              Your Instructor
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-3 md:mb-4 text-white">Mrs. Soma Chatterjee</h2>
            <div className="text-[#a1a1aa] text-base sm:text-lg mb-6 md:mb-8 font-medium">M.A. (Bengali), C.U. (2000) | B.Ed</div>
            <p className="text-[15px] sm:text-[16px] md:text-lg text-gray-300 leading-relaxed mb-8 md:mb-10 max-w-3xl mx-auto">
              With over 25 years of teaching experience across schools and private tutoring, I am dedicated to helping students of ALL levels master the Bengali language. Whether you're struggling with complex literature or trying to perfect your grammar and writing skills, my goal is to break down tough concepts into easy, clear explanations.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={coursesRef} className="py-16 sm:py-20 bg-[#0f0f0f] border-y border-[#1f1f1f] scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 md:mb-6 text-white leading-tight">
              Everything you need to<br className="hidden sm:block"/> conquer your exams
            </h2>
            <p className="text-[#a1a1aa] text-[15px] sm:text-base md:text-lg max-w-2xl mx-auto">
              From fundamental grammar to deep literature breakdowns, master every aspect of the Bengali language.
            </p>
          </div>

          <div
            ref={featuresRef}
            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 transition-all duration-700 transform ${featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {[
              { title: 'Clear Explanations', icon: BookOpen, desc: 'Comprehensive curriculum covering College, Competitive exams, ICSE/ISC, CBSE, WB boards.' },
              { title: 'Grammar & Vocab', icon: Feather, desc: 'Conquer the core of the language. Build a strong foundation in grammar, vocabulary, and writing.' },
              { title: 'Literature Mastery', icon: NotebookPen, desc: 'Unlock the meaning of Bengali stories, poems, and prose. Understand and break down tough works.' },
              { title: 'Exam Strategies', icon: Target, desc: 'Ace your Bengali exams with proven tips. Participate in mock tests conducted and checked personally.' },
            ].map((feature, idx) => (
              <div key={idx} className="group relative bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 md:p-8 transition-all duration-300 hover:border-[#f4cc44]/40 hover:bg-[#1a1a1a]">
                <feature.icon size={24} className="text-[#f4cc44] mb-4 md:mb-5" />
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">{feature.title}</h3>
                <p className="text-[14px] md:text-[15px] text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notes / Call to Action */}
      <section ref={notesRef} className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div
            ref={ctaRef}
            className={`bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#f4cc44]/30 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 md:p-14 text-center relative overflow-hidden transition-all duration-700 transform ${ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-white mb-4 md:mb-6">Premium Study Materials</h2>
            <p className="text-[15px] sm:text-base md:text-lg text-gray-300 mb-8 md:mb-10 max-w-2xl mx-auto">
              Comprehensive PDF notes available for ICSE & ISC Bengali, as well as CBSE Class 10. Get the exact materials you need to score top marks.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-5">
              <button onClick={openWhatsApp} className="w-full sm:w-auto inline-flex items-center justify-center px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-[15px] md:text-[16px] gap-2 bg-[#f4cc44] text-black hover:scale-105 transition-all">
                <FaWhatsapp size={16} className="sm:w-[18px] sm:h-[18px]" />
                WhatsApp +91 8777416211
              </button>
              <button onClick={openSampleNotes} className="w-full sm:w-auto inline-flex items-center justify-center px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-[15px] md:text-[16px] gap-2 bg-white text-black hover:scale-105 transition-all">
                <FileText size={20} />
                View Sample Notes
              </button>
            </div>
            <p className="text-[12px] md:text-[13px] text-gray-500 mt-6 mb-0">
              Note: Voice calls will not be entertained on this number.
            </p>
          </div>
        </div>
      </section>

      {/* Mock Tests Section */}
      <section ref={testsRef} id="tests" className="py-16 sm:py-20 md:py-24 bg-[#0f0f0f] border-t border-[#1f1f1f] scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div
            ref={mockTestsSectionRef}
            className={`rounded-3xl border border-[#2a2a2a] bg-gradient-to-b from-[#141414] to-[#0a0a0a] p-6 sm:p-10 md:p-12 lg:p-14 shadow-2xl transition-all duration-700 transform ${mockTestsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 items-center">
              <div>
                <div className="inline-flex items-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] text-[#f4cc44] text-[10px] sm:text-[12px] font-bold uppercase tracking-widest mb-4">
                  Weekly Practice Program
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 text-white leading-tight">
                  Bengali Mock Tests
                </h2>
                <p className="text-[15px] sm:text-base md:text-lg text-gray-300 leading-relaxed mb-6 max-w-[620px]">
                  Practice with timed tests, chapter-wise evaluation, and answer feedback checked personally. Improve speed, structure, and scoring confidence before your final exams.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 mb-8">
                  {['Timed Test Format', 'Detailed Feedback', 'Board Pattern'].map((item) => (
                    <div key={item} className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black/50 border border-gray-700 text-[12px] sm:text-[13px] text-gray-300 font-medium">
                      {item}
                    </div>
                  ))}
                </div>
                <button onClick={openMockTestsWhatsApp} className="w-full sm:w-auto inline-flex items-center justify-center px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-[15px] md:text-[16px] gap-2 bg-[#f4cc44] text-black hover:scale-105 transition-all shadow-[0_0_15px_rgba(244,204,68,0.2)]">
                  <ClipboardList size={20} />
                  Join Mock Test on WhatsApp
                </button>
              </div>

              <div className="rounded-2xl border border-[#2a2a2a] bg-black/40 p-6 sm:p-8 backdrop-blur-sm h-full flex flex-col justify-center">
                <h3 className="text-[18px] sm:text-[22px] font-bold text-white mb-5 sm:mb-6">What You Will Get</h3>
                <div className="space-y-4 sm:space-y-5 text-gray-300 text-[14px] sm:text-[15px]">
                  {[
                    'Full-length mock tests based on exact ICSE/ISC, CBSE, and WB patterns.',
                    'Detailed performance breakdown to quickly identify and fix weak areas.',
                    'Direct WhatsApp support, reminders, and feedback for all test schedules.',
                  ].map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-[#f4cc44] mt-0.5 shrink-0" />
                      <p className="leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sister Channel (Maths Remedy) */}
      <section className="bg-[#050505] border-t border-[#1f1f1f] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div
            ref={sisterRef}
            className={`flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 p-6 sm:p-10 md:p-12 rounded-[2rem] border border-[#2a2a2a] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] transition-all duration-700 transform ${sisterVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex lg:hidden items-center px-3 py-1 rounded-full bg-[#141414] border border-[#2a2a2a] text-[#f4cc44] text-[10px] font-bold uppercase tracking-widest mb-4">
                Sister Channel
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mb-3 md:mb-4">Maths Remedy</h2>
              <p className="text-[14px] sm:text-base md:text-lg text-gray-400 leading-relaxed">
                Struggling with numbers? Check out our sister channel, "Maths Remedy", designed to simplify mathematics with the same clarity and dedication as The Bengali Guide.
              </p>
            </div>
            <button onClick={openMathsRemedy} className="w-full lg:w-auto whitespace-nowrap inline-flex items-center justify-center px-6 md:px-8 py-3.5 md:py-4 rounded-full font-bold text-[15px] md:text-[16px] gap-2 bg-[#f4cc44] text-black hover:scale-105 transition-all shadow-[0_0_15px_rgba(244,204,68,0.2)]">
              <FaYoutube size={20} />
              Visit Maths Remedy
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-[#1f1f1f] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 text-gray-400">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-5 sm:mb-6 text-white cursor-pointer" onClick={() => scrollToSection(homeRef)}>
              <BookOpen className="text-[#f4cc44]" size={24} />
              <span className="text-lg sm:text-xl font-serif font-bold uppercase tracking-widest">The Bengali Guide</span>
            </div>
            <p className="text-[13px] sm:text-sm leading-relaxed max-w-sm mb-6">
              Master Bengali with easy & clear discussions. Expert guidance for students of all levels by Mrs. Soma Chatterjee.
            </p>
            <div className="flex items-center gap-4 sm:gap-5 text-gray-400">
              {[ 
                { Icon: FaYoutube, url: 'https://youtube.com/@TheBengaliGuide' }, 
                { Icon: FaInstagram, url: '#' }, 
                { Icon: FaFacebookF, url: '#' }
              ].map(({ Icon, url }, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-[#f4cc44] transition-colors hover:scale-110">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-5 sm:mb-6 tracking-wide text-sm sm:text-base">QUICK LINKS</h3>
            <div className="flex flex-col gap-3 text-[13px] sm:text-sm">
              <button onClick={() => scrollToSection(homeRef)} className="text-left hover:text-[#f4cc44] w-max">Home</button>
              <button onClick={openYouTube} className="text-left hover:text-[#f4cc44] w-max">YouTube Channel</button>
              <button onClick={openMathsRemedy} className="text-left hover:text-[#f4cc44] w-max">Maths Remedy</button>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-5 sm:mb-6 tracking-wide text-sm sm:text-base">CONTACT</h3>
            <div className="flex flex-col gap-3 sm:gap-4 text-[13px] sm:text-sm break-all sm:break-normal">
              <div className="flex items-center gap-3"><Mail size={16} className="text-[#f4cc44] shrink-0"/> thebengaliguide@gmail.com</div>
              <div className="flex items-center gap-3 cursor-pointer hover:text-[#f4cc44] w-max" onClick={openWhatsApp}><FaWhatsapp size={16} className="text-[#f4cc44] shrink-0"/> +91 8777416211</div>
              <div className="flex items-center gap-3"><MapPin size={16} className="text-[#f4cc44] shrink-0"/> India</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-[#1f1f1f] text-center text-[12px] sm:text-sm">
          © {new Date().getFullYear()} The Bengali Guide. All rights reserved.
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 sm:bottom-8 right-6 sm:right-8 z-50 p-2.5 sm:p-3 bg-[#f4cc44] text-black rounded-full shadow-[0_0_15px_rgba(244,204,68,0.4)] hover:scale-110 transition-all"
        >
          <ChevronUp size={20} className="sm:w-6 sm:h-6" strokeWidth={3} />
        </button>
      )}
    </div>
  );
};

export default BengaliGuideLanding;