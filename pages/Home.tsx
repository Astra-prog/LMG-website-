import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Star,
  Zap,
  Sparkles,
  Lock,
  ChevronRight,
  PlayCircle,
  ShieldCheck,
  Users,
  TrendingUp
} from 'lucide-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { SERVICES, REVIEWS } from '../constants';

const Home: React.FC = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Explicit images for Hero Section
  const HERO_BEFORE = "https://i.postimg.cc/W12x6Zn5/9f35562c-28d6-412c-941f-0695063f4357.png";
  const HERO_AFTER = "https://i.postimg.cc/ydFTbQ6L/rajini1.jpg";

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-enter');
          observerRef.current?.unobserve(entry.target); // Only animate once
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="space-y-0 pb-0 bg-white overflow-x-hidden font-sans">
      <style>{`
        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .animate-enter {
          opacity: 1;
          transform: translateY(0);
        }
        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* 1. HERO SECTION (THE HOOK) */}
      <section className="relative pt-24 lg:pt-36 pb-24 lg:pb-40 overflow-hidden">
        {/* Dynamic Background - Strictly Red/Gray/White */}
        <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[70%] bg-gradient-to-bl from-brand-50/40 to-transparent rounded-full blur-[100px] -z-10 animate-pulse duration-[5000ms]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[60%] bg-gray-100/80 rounded-full blur-[100px] -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

            {/* Left Content */}
            <div className="lg:w-1/2 text-center lg:text-left z-10">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm hover:shadow-md transition-all duration-300 mb-8 animate-in slide-in-from-bottom-4 fade-in hover:scale-105 cursor-default">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-600"></span>
                </span>
                <span className="tracking-tight">Active in <span className="font-bold text-slate-900">12 Cities</span> across India</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-secondary leading-[1.1] mb-8 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-100">
                Don't just edit. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-secondary relative">
                  Perfect it.
                  <svg className="absolute w-full h-3 -bottom-2 left-0 text-brand-200 -z-10 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </span>
              </h1>

              {/* Subtext */}
              <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-10 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-200 font-medium">
                Stop relying on hit-or-miss AI filters. We connect you to <span className="bg-secondary text-white px-2 py-0.5 rounded font-bold">verified local experts</span> who use top-tier tech to deliver studio-quality results in hours.
              </p>

              {/* CTA Group */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
                <Link
                  to="/order"
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-3 bg-brand-600 text-white text-lg font-bold px-10 py-4 rounded-full shadow-xl shadow-brand-600/25 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-600/40 active:scale-95"
                >
                  <span className="relative z-10 flex items-center gap-2">Enhance My Photos <Zap size={20} className="fill-current group-hover:scale-110 transition-transform duration-300" /></span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />
                </Link>
                <Link
                  to="/hubs"
                  className="inline-flex items-center justify-center gap-2 bg-white border-2 border-slate-200 hover:border-brand-200 text-slate-700 hover:text-brand-600 text-lg font-bold px-10 py-4 rounded-full transition-all hover:bg-slate-50 hover:-translate-y-1 hover:shadow-lg"
                >
                  Find Nearby Hub <MapPin size={20} />
                </Link>
              </div>

              {/* Social Proof */}
              <div className="pt-12 flex items-center justify-center lg:justify-start gap-6 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-500">
                <div className="flex -space-x-4 hover:space-x-1 transition-all duration-300 cursor-default">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-[3px] border-white shadow-md overflow-hidden bg-slate-200">
                      <img className="w-full h-full object-cover" src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-[3px] border-white bg-secondary flex items-center justify-center text-xs font-bold text-white shadow-md relative z-10">
                    2k+
                  </div>
                </div>
                <div className="flex flex-col text-left">
                  <div className="flex text-yellow-500 gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={18} fill="currentColor" className="drop-shadow-sm" />)}
                  </div>
                  <span className="text-slate-500 text-sm font-medium">Rated 4.8/5 by <span className="font-bold text-slate-900">10,000+ users</span></span>
                </div>
              </div>
            </div>

            {/* Right Visual (Comparison) */}
            <div className="lg:w-1/2 w-full relative animate-in slide-in-from-right-12 fade-in duration-1000 delay-300 perspective-1000 flex justify-center lg:justify-end">
              <div className="relative z-10 bg-white p-3 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transform rotate-1 hover:rotate-0 transition-all duration-700 ease-out border border-slate-100 w-full max-w-sm lg:max-w-md group">
                <BeforeAfterSlider
                  before={HERO_BEFORE}
                  after={HERO_AFTER}
                  className="aspect-[1080/1610] w-full h-auto rounded-[2rem] shadow-inner"
                />

                {/* Floating Badge 1 */}
                <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.15)] border border-slate-100 flex items-center gap-4 animate-float duration-[4000ms] z-20 hover:scale-105 transition-transform">
                  <div className="bg-green-50 p-2.5 rounded-full text-green-600 shadow-sm border border-green-100">
                    <CheckCircle2 size={26} strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Status</p>
                    <p className="font-bold text-slate-900 text-lg leading-none mt-0.5">Ready in 2 hrs</p>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute top-12 -right-8 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.15)] border border-slate-100 flex items-center gap-3 animate-float duration-[5000ms] delay-1000 z-20 hidden sm:flex hover:scale-105 transition-transform">
                  <div className="bg-brand-50 p-2 rounded-full text-brand-600 border border-brand-100">
                    <Sparkles size={20} strokeWidth={2.5} />
                  </div>
                  <div className="pr-2">
                    <p className="font-bold text-slate-900 text-sm">AI + Human QC</p>
                  </div>
                </div>
              </div>

              {/* Abstract Decor */}
              <div className="absolute -top-12 -right-12 w-80 h-80 bg-brand-100/30 rounded-full blur-[90px] -z-10 animate-pulse" />
              <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-gray-100 rounded-full blur-[90px] -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOGO STRIP (TRUST) */}
      <section className="border-y border-slate-100 bg-slate-50/40 py-16 reveal-on-scroll">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.25em] mb-12">Powering workflows for modern teams</p>
          <div className="flex flex-wrap justify-center items-center gap-x-20 gap-y-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            {['StudioOne', 'PixelPerfect', 'CreativeMinds', 'WedMeGood', 'UrbanClap'].map((brand, i) => (
              <span key={i} className="text-2xl md:text-3xl font-black text-slate-900 cursor-default tracking-tighter hover:scale-110 transition-transform">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VALUE PROPOSITION (BENEFITS) */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center max-w-3xl mx-auto mb-24 reveal-on-scroll">
          <h2 className="text-brand-600 font-bold tracking-widest uppercase text-xs mb-5 bg-brand-50 inline-block px-4 py-1.5 rounded-full border border-brand-100">The Lakshmi Standard</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-secondary mb-6 tracking-tight leading-tight">Why smart creators <br className="hidden md:block" />choose local hubs.</h3>
          <p className="text-xl text-slate-500 font-light leading-relaxed">We combine the speed of AI technology with the accountability and craftsmanship of your neighborhood studio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {/* Benefit 1 */}
          <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-10px_rgba(220,38,38,0.1)] transition-all duration-500 hover:-translate-y-2 reveal-on-scroll delay-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity transform group-hover:scale-110 duration-700 pointer-events-none">
              <Sparkles size={200} className="fill-current text-brand-600" />
            </div>
            <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-sm border border-brand-100">
              <Sparkles size={32} strokeWidth={2} />
            </div>
            <h4 className="text-2xl font-bold text-secondary mb-4 group-hover:text-brand-600 transition-colors">AI Speed, Human Touch</h4>
            <p className="text-slate-500 leading-relaxed text-lg">
              AI filters are fast but often look fake. Our model uses AI for the heavy lifting (90%), then a <span className="font-bold text-slate-800 bg-brand-50 px-1 rounded">verified human expert</span> refines the details.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 reveal-on-scroll delay-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity transform group-hover:scale-110 duration-700 pointer-events-none">
              <Clock size={200} className="fill-current text-secondary" />
            </div>
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-900 mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-sm border border-slate-200">
              <Clock size={32} strokeWidth={2} />
            </div>
            <h4 className="text-2xl font-bold text-secondary mb-4">Hyperlocal Speed</h4>
            <p className="text-slate-500 leading-relaxed text-lg">
              Why wait 48 hours for an online freelancer? By routing orders to nearby hubs, we offer <span className="font-bold text-slate-800 bg-slate-100 px-1 rounded">same-day turnaround</span>. Pickup available.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 reveal-on-scroll delay-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity transform group-hover:scale-110 duration-700 pointer-events-none">
              <ShieldCheck size={200} className="fill-current text-green-600" />
            </div>
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-sm border border-green-100">
              <ShieldCheck size={32} strokeWidth={2} />
            </div>
            <h4 className="text-2xl font-bold text-secondary mb-4 group-hover:text-green-600 transition-colors">Privacy First</h4>
            <p className="text-slate-500 leading-relaxed text-lg">
              Your memories are personal. We use bank-grade encryption. Files are <span className="font-bold text-slate-800 bg-green-50 px-1 rounded">auto-deleted</span> after 7 days.
            </p>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (DARK MODE) */}
      <section className="bg-secondary py-32 text-white relative overflow-hidden reveal-on-scroll">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.07] mix-blend-soft-light pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-24 items-start">

            {/* Sticky Header */}
            <div className="md:w-1/3 sticky top-32">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">From upload to <span className="text-brand-600">"Wow"</span> in 4 steps.</h2>
              <p className="text-slate-400 text-xl mb-12 leading-relaxed font-light">A seamless workflow designed for simplicity. Track every pixel of progress from your phone.</p>
              <Link to="/order" className="group text-white font-bold text-lg flex items-center gap-3 bg-white/10 hover:bg-brand-600 backdrop-blur-md border border-white/10 px-8 py-4 rounded-full w-fit transition-all hover:shadow-xl hover:border-brand-500 hover:-translate-y-1">
                Start an Order <PlayCircle size={22} className="group-hover:fill-current transition-all" />
              </Link>
            </div>

            {/* Steps Grid */}
            <div className="md:w-2/3 relative pt-4">
              {/* Dashed Line */}
              <div className="absolute left-[35px] top-10 bottom-20 w-0.5 border-l-2 border-dashed border-white/10 hidden md:block"></div>

              <div className="grid grid-cols-1 gap-12">
                {[
                  { step: '01', title: 'Upload & Relax', desc: 'Drag & drop your raw images. Our secure system scans quality instantly.' },
                  { step: '02', title: 'Smart Match', desc: 'We route your order to the best available local hub based on style and capacity.' },
                  { step: '03', title: 'Expert Enhance', desc: 'Editors apply the magic touch, combining AI tools with manual refinement.' },
                  { step: '04', title: 'Deliver & Print', desc: 'Download high-res files instantly or request physical prints delivered to your doorstep.' },
                ].map((s, i) => (
                  <div key={i} className={`relative group pl-0 md:pl-24 reveal-on-scroll delay-${i * 100}`}>
                    {/* Number Circle */}
                    <div className="hidden md:flex absolute left-0 top-0 w-[72px] h-[72px] rounded-2xl bg-white/5 border border-white/10 items-center justify-center font-mono text-2xl font-bold text-brand-600 shadow-2xl z-10 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-500 transition-all duration-500">
                      {s.step}
                    </div>

                    <div className="bg-white/5 border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:bg-white/10 transition-all duration-500 hover:-translate-x-2 hover:border-white/20">
                      <div className="flex md:hidden w-12 h-12 bg-brand-600 rounded-lg items-center justify-center font-bold mb-4 shadow-lg">{s.step}</div>
                      <h4 className="text-2xl font-bold mb-3 group-hover:text-brand-400 transition-colors">{s.title}</h4>
                      <p className="text-slate-400 text-lg leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES CARDS */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-32 reveal-on-scroll">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">What can we fix for you?</h2>
            <p className="text-xl text-slate-500 font-light">Professional grade editing for every need. Studio quality, guaranteed.</p>
          </div>
          {SERVICES.length > 0 && (
            <Link to="/services" className="hidden md:flex items-center gap-2 text-brand-600 font-bold hover:text-brand-800 transition-colors group text-lg border-b-2 border-transparent hover:border-brand-600 pb-1">
              View All Services <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {SERVICES.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, index) => (
                <div key={service.id} className={`group relative bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/60 transition-all duration-500 hover:-translate-y-2 reveal-on-scroll delay-${index * 100}`}>
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                    <img
                      src={service.imageAfter}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 text-slate-800">
                      <Clock size={14} className="text-brand-600" /> {service.turnaround}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="mb-4">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded mb-3">{service.category}</span>
                      <h3 className="font-bold text-xl text-secondary leading-tight group-hover:text-brand-600 transition-colors">{service.title}</h3>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-100 pt-5 mt-6">
                      <div>
                        <span className="text-xs text-slate-400 block font-medium uppercase tracking-wide">Starting at</span>
                        <span className="font-bold text-slate-900 text-2xl">₹{service.priceStart}</span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                        <ArrowRight size={18} />
                      </div>
                    </div>
                  </div>
                  <Link to={`/order?service=${service.id}`} className="absolute inset-0 z-10" />
                </div>
              ))}
            </div>

            <div className="mt-12 text-center md:hidden">
              <Link to="/services" className="inline-flex items-center gap-2 bg-secondary text-white px-8 py-4 rounded-full font-bold active:scale-95 transition-transform shadow-xl">
                View All Services <ArrowRight size={18} />
              </Link>
            </div>
          </>
        ) : (
          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-16 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles size={40} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-700 mb-3">Services Coming Soon</h3>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">We're setting up our premium photo enhancement services. Check back soon or contact us to learn more!</p>
            <Link to="/support" className="inline-flex items-center gap-2 bg-brand-600 text-white px-8 py-3 rounded-full font-bold hover:bg-brand-700 transition-colors">
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 reveal-on-scroll pb-32">
        <div className="bg-brand-50 rounded-[3rem] p-10 md:p-24 relative overflow-hidden">
          {/* Decorative quotes */}
          <div className="absolute top-12 left-12 text-brand-200 font-serif text-[250px] leading-none opacity-60 pointer-events-none select-none">"</div>

          <div className="relative z-10 text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Trusted by the community</h2>
            <p className="text-slate-500 text-lg">See what our happy customers are saying about their experience.</p>
          </div>

          {REVIEWS.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {REVIEWS.map((review, index) => (
                <div key={review.id} className={`bg-white p-10 rounded-[2rem] shadow-sm border border-brand-100 flex flex-col hover:shadow-[0_20px_50px_-10px_rgba(220,38,38,0.1)] transition-all duration-300 hover:-translate-y-2 reveal-on-scroll delay-${index * 100}`}>
                  <div className="flex gap-1 text-yellow-500 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill={i < review.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <p className="text-slate-700 italic mb-8 flex-grow text-lg leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-4 border-t border-slate-50 pt-6 mt-auto">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-50 to-white rounded-full flex items-center justify-center font-bold text-brand-600 text-xl shadow-inner border border-brand-100">
                      {review.user.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-secondary text-lg">{review.user}</p>
                      <p className="text-sm text-slate-500 flex items-center gap-1">
                        <MapPin size={12} /> {review.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Users size={32} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">Reviews Coming Soon</h3>
              <p className="text-slate-500">Be among the first to experience our services and share your feedback!</p>
            </div>
          )}
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-32 reveal-on-scroll">
        <div className="bg-secondary rounded-[3rem] p-12 md:p-28 text-center text-white relative overflow-hidden group shadow-2xl">
          {/* Abstract circles */}
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-600 opacity-20 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 group-hover:scale-125" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gray-700 opacity-40 rounded-full blur-[150px] translate-x-1/4 translate-y-1/4 transition-transform duration-1000 group-hover:scale-125" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tight">Ready to maximize your photo quality?</h2>
            <p className="text-slate-300 text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Join thousands of creators and families who trust Lakshmi Graphics. <br className="hidden md:block" />
              <span className="text-white font-medium">100% Money-back guarantee</span> if you're not smiling.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link
                to="/order"
                className="bg-brand-600 text-white text-xl font-bold px-12 py-5 rounded-full shadow-2xl shadow-brand-600/30 hover:bg-brand-500 transition-all hover:-translate-y-1 hover:shadow-brand-600/50"
              >
                Start Your Order
              </Link>
              <Link
                to="/partner"
                className="bg-white/5 backdrop-blur-md text-white text-xl font-bold px-12 py-5 rounded-full hover:bg-white/10 transition-colors border border-white/10"
              >
                Become a Partner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;