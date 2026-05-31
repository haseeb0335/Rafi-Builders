import React, { useState, useMemo } from 'react';
import { 
  FiArrowUpRight, FiShield, FiSliders, FiCalendar, FiHeadphones, 
  FiPlay, FiArrowRight, FiMenu, FiX, FiMail, FiPhone, FiMapPin,
  FiMaximize, FiTag, FiClock
} from 'react-icons/fi';

export default function RafiRealEstate() {
  const [mobileMenu, setMobileMenu] = useState(false);
  
  // Interactive Filter States
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [locationQuery, setLocationQuery] = useState('');
  const [plotSize, setPlotSize] = useState('All');

  const categories = ['ALL', 'RESIDENTIAL VILLAS', 'COMMERCIAL HUBS', 'LUXURY PLOTS'];

  // Robust Live Real Estate Database Array
  const propertiesDatabase = useMemo(() => [
    {
      id: 1,
      title: "The Pinecrest Estate",
      category: "RESIDENTIAL VILLAS",
      status: "For Sale",
      location: "Jinnah Avenue, Phase 1",
      specs: "450 Sq. Yds • 4 Bedrooms • Panoramic View",
      size: "500", // Fits under 500 block grouping
      price: "$1,250,000",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600"
    },
    {
      id: 2,
      title: "Lakeside Luxury Villa",
      category: "RESIDENTIAL VILLAS",
      status: "For Rent",
      location: "Sunset Boulevard, Phase 2",
      specs: "600 Sq. Yds • 5 Bedrooms • Private Pool Lounge",
      size: "1000", 
      price: "$4,500 / mo",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600"
    },
    {
      id: 3,
      title: "The Horizon Mansion",
      category: "RESIDENTIAL VILLAS",
      status: "Under Construction",
      location: "Main Ikhtiar Road, Phase 1",
      specs: "500 Sq. Yds • 4 Bedrooms • Executive Terrace",
      size: "500",
      price: "Est. $950,000",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600"
    },
    {
      id: 4,
      title: "Infinity Corporate Plaza",
      category: "COMMERCIAL HUBS",
      status: "Under Construction",
      location: "Commercial Avenue, Sector C",
      specs: "1000 Sq. Yds • High-Rise Corporate Offices",
      size: "1000",
      price: "Inquire for Rates",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600"
    },
    {
      id: 5,
      title: "Prime Crest Corner Plot",
      category: "LUXURY PLOTS",
      status: "For Sale",
      location: "Jinnah Avenue, Phase 4",
      specs: "250 Sq. Yds • Facing Central Theme Park",
      size: "250",
      price: "$320,000",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600"
    },
    {
      id: 6,
      title: "Midway Executive Commercial Arcade",
      category: "COMMERCIAL HUBS",
      status: "For Rent",
      location: "Midway Commercial, Phase 1",
      specs: "125 Sq. Yds • Triple Story Showroom Space",
      size: "125",
      price: "$2,800 / mo",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600"
    }
  ], []);

  // Live Structural Filter Logic Processing Engine
  const filteredProperties = useMemo(() => {
    return propertiesDatabase.filter(item => {
      const matchCategory = activeCategory === 'ALL' || item.category === activeCategory;
      const matchLocation = item.location.toLowerCase().includes(locationQuery.toLowerCase());
      const matchSize = plotSize === 'All' || item.size === plotSize;
      return matchCategory && matchLocation && matchSize;
    });
  }, [propertiesDatabase, activeCategory, locationQuery, plotSize]);

  // Quick Segment Setter Helpers
  const handleSegmentTrigger = (statusType) => {
    setActiveCategory('ALL');
    setLocationQuery('');
    setPlotSize('All');
    
    setTimeout(() => {
      const targetElement = document.getElementById('projects');
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const stats = [
    {
      icon: <FiShield className="text-xl text-slate-300 group-hover:text-white transition-colors duration-300" />,
      title: "Premium Construction Quality",
      desc: "Using structural grade materials and state-of-the-art tech layers.",
      value: "15+",
      label: "years of excellence"
    },
    {
      icon: <FiSliders className="text-xl text-slate-300 group-hover:text-white transition-colors duration-300" />,
      title: "Bespoke Architecture",
      desc: "Custom layouts tailor-made to fit luxury living metrics.",
      value: "250+",
      label: "delivered projects"
    },
    {
      icon: <FiCalendar className="text-xl text-slate-300 group-hover:text-white transition-colors duration-300" />,
      title: "Strict Timeline Adherence",
      desc: "Carefully structured project phases to guarantee timely keys handovers.",
      value: "0",
      label: "delayed handovers"
    },
    {
      icon: <FiHeadphones className="text-xl text-slate-300 group-hover:text-white transition-colors duration-300" />,
      title: "24/7 Priority Support",
      desc: "Dedicated project managers keeping you constantly in the loop.",
      value: "100%",
      label: "satisfied clients"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0D14] text-slate-100 font-sans antialiased selection:bg-white/10 scroll-smooth">

      {/* ================= HERO FRAMEWORK ================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-between bg-[#0A0D14]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1800" 
            alt="Rafi Luxury Real Estate Masterpiece" 
            className="w-full h-full object-cover object-center opacity-45 transform scale-101"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D14] via-[#0A0D14]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-black/40" />
        </div>

        {/* Global Functional Nav Strip Layout */}
        <nav className="relative z-30 max-w-7xl mx-auto w-full px-6 sm:px-12 h-24 flex justify-between items-center border-b border-white/5 backdrop-blur-md bg-transparent">
          <div onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col text-left text-white cursor-pointer">
            <span className="text-2xl font-black tracking-widest uppercase leading-none">Rafi</span>
            <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase mt-1">Real Estate & Builders</span>
          </div>

          {/* Interactive Navigation Scroll Links */}
          <div className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            <a href="#about" className="hover:text-white transition-colors relative py-1 group">Why Choose Us</a>
            <a href="#projects" className="hover:text-white transition-colors relative py-1 group">Our Projects</a>
            <a href="#contact" className="hover:text-white transition-colors relative py-1 group">Contact Direct</a>
          </div>

          <div className="hidden md:block">
            <a 
              href="#contact"
              className="bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all shadow-xl inline-flex items-center gap-2 cursor-pointer hover:scale-103"
            >
              <span>Get Consultation</span>
              <FiArrowUpRight className="text-sm" />
            </a>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden text-white text-2xl p-2 cursor-pointer">
            {mobileMenu ? <FiX /> : <FiMenu />}
          </button>
        </nav>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-12 flex flex-col justify-center flex-grow text-left py-24 sm:py-32 lg:pb-52">
          <div className="max-w-4xl space-y-6 lg:space-y-8">
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-extralight text-white tracking-tight leading-[1.05]">
              Building Modern <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
                Architectural Masterpieces
              </span> <br />
              for Inspired Living.
            </h1>
            <p className="text-slate-400 text-sm sm:text-base font-normal max-w-xl leading-relaxed">
              Timeless design engineered with absolute precision. We transform raw blueprints into premium residential environments where every single finish details feel intentional.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 pt-6">
              <button 
                onClick={() => handleSegmentTrigger('Under Construction')}
                className="bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold uppercase tracking-widest px-8 h-14 rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:scale-102"
              >
                <span>Under Construction Portfolio</span>
                <FiArrowRight />
              </button>
              <a 
                href="#contact"
                className="flex items-center gap-3 text-white hover:text-slate-200 text-xs font-bold uppercase tracking-widest transition-colors bg-white/5 hover:bg-white/10 backdrop-blur-md px-6 h-14 rounded-full cursor-pointer border border-white/10"
              >
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-slate-950"><FiPlay className="text-[10px] translate-x-0.5" /></span>
                <span>Watch Brand Video</span>
              </a>
            </div>
          </div>
        </div>

        {/* Lower Info Ribbon Area */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-12 pb-24 hidden lg:flex justify-between items-end border-t border-white/5 pt-6">
          <div className="flex items-center gap-4 bg-white/[0.02] backdrop-blur-md border border-white/5 p-3 px-5 rounded-2xl">
            <div className="w-8 h-8 rounded-lg bg-white/10 overflow-hidden shrink-0">
              <img src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=150" alt="Premium Details" className="w-full h-full object-cover" />
            </div>
            <p className="text-[11px] text-slate-400 tracking-wide font-medium">
              <span className="text-white font-bold uppercase block text-[10px]">Individual Approach</span>
              Custom high-end premium finishes applied uniquely to each layout blueprint.
            </p>
          </div>
          <span className="text-xs text-slate-500 font-mono tracking-widest">RAFI // CORPORATE HUB</span>
        </div>

        {/* Mobile Navigation Dropdown Overlay Drawer */}
        <div className={`fixed inset-0 bg-[#0A0D14] z-50 flex flex-col justify-center items-center transition-all duration-300 ${mobileMenu ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
          <button onClick={() => setMobileMenu(false)} className="absolute top-6 right-6 text-white text-3xl p-2 cursor-pointer"><FiX /></button>
          <div className="flex flex-col items-center gap-8 text-center text-lg font-bold text-white uppercase tracking-widest">
            <a href="#about" onClick={() => setMobileMenu(false)}>Why Choose Us</a>
            <a href="#projects" onClick={() => setMobileMenu(false)}>Our Projects</a>
            <a href="#contact" onClick={() => setMobileMenu(false)}>Contact Direct</a>
          </div>
        </div>
      </section>

      {/* ================= DYNAMIC MULTI-FUNCTION SEARCH FILTER BLOCK ================= */}
      <div className="w-full max-w-6xl mx-auto px-6 relative z-40 -translate-y-12 lg:-translate-y-16">
        <div className="w-full bg-[#0E131F]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 lg:p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]">
          
          {/* Category Quick Pill Selection Row */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-white/5 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-white text-slate-950 shadow-lg scale-102'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Inputs Matrix Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            
            {/* Field Set 1: Project Location Query Input */}
            <div className="md:col-span-5 space-y-2 text-left">
              <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
                <FiMapPin className="text-slate-500" /> Project Location
              </label>
              <input
                type="text"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                placeholder="Type location (e.g. Jinnah, Sunset...)"
                className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-4 text-xs font-medium text-white placeholder-slate-500 focus:outline-hidden focus:border-white/30 focus:bg-white/[0.05] transition-all"
              />
            </div>

            {/* Field Set 2: Structural Dropdown Selector */}
            <div className="md:col-span-4 space-y-2 text-left">
              <label className="text-[10px] font-bold tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
                <FiMaximize className="text-slate-500" /> Area / Plot Size
              </label>
              <select
                value={plotSize}
                onChange={(e) => setPlotSize(e.target.value)}
                className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-4 text-xs font-medium text-white appearance-none cursor-pointer focus:outline-hidden focus:border-white/30 focus:bg-white/[0.05] transition-all"
              >
                <option value="All" className="bg-[#0A0D14] text-white">All Sizes</option>
                <option value="125" className="bg-[#0A0D14] text-white">125 Sq. Yds</option>
                <option value="250" className="bg-[#0A0D14] text-white">250 Sq. Yds</option>
                <option value="500" className="bg-[#0A0D14] text-white">500 Sq. Yds</option>
                <option value="1000" className="bg-[#0A0D14] text-white">1000 Sq. Yds</option>
              </select>
            </div>

            {/* Reset Action Indicator Trigger */}
            <div className="md:col-span-3">
              <button
                onClick={() => { setLocationQuery(''); setPlotSize('All'); setActiveCategory('ALL'); }}
                className="w-full h-14 bg-white/5 border border-white/10 hover:bg-white hover:text-slate-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <FiSliders className="text-sm shrink-0" />
                <span>Reset Parameters</span>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ================= STATS DIRECTORY SECTION ================= */}
      <section id="about" className="max-w-7xl mx-auto px-6 sm:px-12 pt-8 pb-24 sm:pb-36 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="text-left space-y-6 lg:col-span-5 lg:sticky lg:top-28">
          <div className="inline-block">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-md">Overview</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extralight text-white tracking-tight leading-[1.15]">
            Reliability. Experience. <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">Attention to detail.</span>
          </h2>
          <p className="text-sm text-slate-400 font-normal leading-relaxed pt-2 max-w-md">
            We don't just erect walls; we engineer lifestyle ecosystems. From groundbreaking execution to final handover, our framework secures absolute control across every structural node.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:col-span-7 text-left">
          {stats.map((item, idx) => (
            <div key={idx} className="group relative bg-white/[0.01] rounded-2xl p-8 border border-white/5 hover:bg-white/[0.03] hover:border-white/10 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl">
              <span className="absolute top-0 left-0 w-full h-[2px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-slate-950 transition-colors duration-300 shrink-0">
                    {item.icon}
                  </div>
                  <div className="text-right">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-white block leading-none">{item.value}</span>
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block mt-1.5">{item.label}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-white tracking-wide uppercase">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= REAL ESTATE ARCHIVE COMPREHENSIVE VIEW ================= */}
      <section id="projects" className="max-w-7xl mx-auto px-6 sm:px-12 py-12 space-y-14">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 text-left border-b border-white/5 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 block mb-1">Our Active Assets Portfolio</span>
            <h2 className="text-3xl font-light text-white tracking-tight">
              Homes where your <span className="font-semibold">legacy begins</span>
            </h2>
          </div>
          
          {/* Quick Informational Active Counter */}
          <div className="text-[10px] uppercase font-bold tracking-widest bg-white/5 px-4 py-2 border border-white/10 rounded-xl text-slate-400">
            Showing <span className="text-white font-black px-1">{filteredProperties.length}</span> Matching Properties
          </div>
        </div>

        {/* Dynamic Display Grid Matrix */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {filteredProperties.map((project) => (
              <div key={project.id} className="group bg-white/[0.01] border border-white/5 rounded-3xl overflow-hidden hover:bg-white/[0.02] hover:border-white/10 transition-all duration-300 flex flex-col shadow-2xl relative">
                
                {/* Reactive Status Strip Tags */}
                <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md shadow-md flex items-center gap-1.5 text-white ${
                    project.status === 'For Sale' ? 'bg-emerald-600/90' : 
                    project.status === 'For Rent' ? 'bg-sky-600/90' : 'bg-amber-600/90'
                  }`}>
                    {project.status === 'Under Construction' ? <FiClock /> : <FiTag />}
                    {project.status}
                  </span>
                </div>

                <div className="h-64 w-full overflow-hidden bg-slate-900 relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-103 transition-all duration-500 ease-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{project.category}</span>
                    <h4 className="text-base font-semibold text-white tracking-tight line-clamp-1">{project.title}</h4>
                    <p className="text-xs text-slate-400 font-normal line-clamp-1 flex items-center gap-1">
                      <FiMapPin className="text-[10px] text-slate-500 shrink-0" />
                      <span>{project.location}</span>
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium pt-1 border-t border-white/5">{project.specs}</p>
                  </div>

                  <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider block text-slate-500 font-bold">Valuation Metric</span>
                      <span className="text-sm font-bold text-white block mt-0.5">{project.price}</span>
                    </div>
                    <a href="#contact" className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-white group-hover:text-slate-950 flex items-center justify-center text-slate-400 transition-all text-xs">
                      <FiArrowRight />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full py-20 text-center bg-white/[0.01] border border-dashed border-white/10 rounded-2xl">
            <FiSliders className="text-3xl mx-auto text-slate-600 mb-3" />
            <p className="text-sm text-slate-400 font-medium">No luxury properties match your selected metrics.</p>
            <button 
              onClick={() => { setLocationQuery(''); setPlotSize('All'); setActiveCategory('ALL'); }}
              className="text-xs text-white underline font-bold uppercase tracking-widest mt-2 block mx-auto cursor-pointer"
            >
              Clear filter options
            </button>
          </div>
        )}
      </section>

      {/* ================= ACTION CALL OUT CONSULTATION HUB ================= */}
      <section id="contact" className="p-6 sm:p-12 max-w-7xl mx-auto py-24">
        <div className="relative bg-white/[0.01] border border-white/5 rounded-[2rem] min-h-[380px] flex flex-col md:flex-row justify-between items-center overflow-hidden p-8 sm:p-16 gap-8 text-left shadow-2xl">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200" alt="Luxury Architecture Layout" className="w-full h-full object-cover opacity-15" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-transparent to-transparent" />
          </div>
          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-block bg-white/5 border border-white/10 px-3 py-1 rounded-md text-[9px] font-bold tracking-widest text-slate-300 uppercase">Consultation Hub</div>
            <h3 className="text-3xl sm:text-4xl font-extralight text-white leading-tight tracking-tight">
              Let's construct your dream home — <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">with premium quality.</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">Drop your plot details parameters right here. Our lead construction consultant architects will analyze your plot layout specifications within 24 hours.</p>
          </div>
          <div className="relative z-10 shrink-0 w-full md:w-auto">
            <form onSubmit={(e) => { e.preventDefault(); alert("Consultation parameters dispatched successfully!"); }} className="space-y-3 bg-[#0A0D14]/90 border border-white/10 p-6 rounded-2xl backdrop-blur-md max-w-sm w-full mx-auto">
              <input type="text" required placeholder="Your Name" className="w-full h-11 bg-white/5 rounded-lg border border-white/10 text-xs px-3 text-white focus:outline-hidden focus:border-white/30" />
              <input type="tel" required placeholder="Contact Number" className="w-full h-11 bg-white/5 rounded-lg border border-white/10 text-xs px-3 text-white focus:outline-hidden focus:border-white/30" />
              <button type="submit" className="w-full h-11 bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg">
                <span>Book Appointment</span>
                <FiArrowUpRight />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="w-full bg-[#07090E] border-t border-white/5 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 text-left pb-16">
          <div className="md:col-span-4 space-y-6">
            <div className="flex flex-col text-left text-white">
              <span className="text-2xl font-black tracking-widest uppercase leading-none">Rafi</span>
              <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase mt-1">Real Estate & Builders</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">An elite real estate engineering firm delivering high-end bespoke architecture, meticulous construction management, and verified timelines for luxury residential ecosystems.</p>
          </div>
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-white">Navigation</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#about" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Our Portfolio</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Book Consultation</a></li>
            </ul>
          </div>
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-white">Our Services</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="hover:text-white transition-colors">Bespoke Architectural Blueprints</li>
              <li className="hover:text-white transition-colors">Full-Stack Construction Execution</li>
              <li className="hover:text-white transition-colors">Interior & Premium Finish Fit-outs</li>
            </ul>
          </div>
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-white">Corporate Contact</h5>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-center gap-2"><FiMail className="text-slate-500 text-sm" /> <span>info@rafibuilders.com</span></li>
              <li className="flex items-center gap-2"><FiPhone className="text-slate-500 text-sm" /> <span>+92 (300) 123-4567</span></li>
              <li className="flex items-start gap-2"><FiMapPin className="text-slate-500 text-sm mt-0.5" /> <span>Executive Suites, Phase 6, DHA, Pakistan</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <span>© {new Date().getFullYear()} Rafi Real Estate & Builders. All Structural Rights Reserved.</span>
          <p className="tracking-wide font-mono text-[10px] uppercase text-slate-600">Engineered by luxury development standards.</p>
        </div>
      </footer>

    </div>
  );
}