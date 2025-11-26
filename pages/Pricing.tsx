import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Zap, Clock, HelpCircle, ArrowRight, Tag, Calculator, ChevronDown, ChevronUp, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  // Calculator State
  const [calcQuantity, setCalcQuantity] = useState(1);
  const [calcService, setCalcService] = useState<'basic' | 'pro' | 'restore'>('pro');
  const [calcRush, setCalcRush] = useState(false);

  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Pricing Logic
  const prices = { basic: 99, pro: 199, restore: 499 };
  const basePrice = prices[calcService];
  
  // Dynamic Feature List based on selection
  const features = {
    basic: [
        'Light & Color Correction',
        'Basic Skin Smoothing',
        'Crop & Resize', 
        'Red Eye Removal',
        '24h Standard Turnaround'
    ],
    pro: [
        'Everything in Basic', 
        'High-End Skin Texture', 
        'Stray Hair Removal', 
        'Background Cleanup', 
        'Same-Day Priority Delivery'
    ],
    restore: [
        'Scratch & Tear Removal', 
        'Colorization (B&W to Color)', 
        'Detail Sharpening', 
        'Print-ready high-res file', 
        'Unlimited Revisions'
    ]
  };
  
  // Volume Discount Logic
  let discountRate = 0;
  if (calcQuantity > 50) discountRate = 0.25;
  else if (calcQuantity > 10) discountRate = 0.15;

  const subtotal = basePrice * calcQuantity;
  const rushFee = calcRush ? subtotal * 0.5 : 0;
  const grossTotal = subtotal + rushFee;
  const discountAmount = grossTotal * discountRate;
  const finalTotal = Math.floor(grossTotal - discountAmount);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    { q: "Do I pay before or after?", a: "We hold your payment in a secure escrow account. The hub only gets paid after you approve the final watermarked preview." },
    { q: "What if I'm not happy with the result?", a: "We offer unlimited free revisions. If you're still not satisfied, we provide a 100% money-back guarantee, no questions asked." },
    { q: "How do bulk discounts work?", a: "Discounts are automatically applied in the cart. 15% off for 11+ images, and 25% off for 50+ images. For 100+ images, contact our sales team for a custom rate." },
    { q: "Are there any hidden fees?", a: "None. The price you see includes all standard edits. Complex requests (like adding a person who wasn't there) may require a custom quote, which you can accept or reject." }
  ];

  return (
    <div className="pb-20 bg-slate-50">
      {/* Hero */}
      <div className="bg-secondary text-white pt-24 pb-32 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-300 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
            Transparent Pricing
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Simple, predictable costs.<br/>No surprises.</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Pay per image or save big on bulk orders. 
            <span className="text-white font-medium"> 100% Money-back guarantee</span> on every pixel.
          </p>
        </div>
        {/* Decor */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gray-800/30 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-4 -mt-20 relative z-20">
        
        {/* Interactive Calculator - The Main Feature */}
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 md:p-10 mb-24 max-w-5xl mx-auto transform transition-transform duration-500">
            <div className="flex flex-col md:flex-row gap-12">
                {/* Left: Controls */}
                <div className="flex-1 space-y-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-brand-100 p-2 rounded-lg text-brand-600">
                            <Calculator size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-secondary">Quick Quote Estimator</h2>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">Select Service Tier</label>
                        <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl">
                            {[
                                { id: 'basic', label: 'Basic', price: 99 },
                                { id: 'pro', label: 'Pro', price: 199 },
                                { id: 'restore', label: 'Restore', price: 499 }
                            ].map(type => (
                                <button
                                    key={type.id}
                                    onClick={() => setCalcService(type.id as any)}
                                    className={`py-3 rounded-lg text-sm font-bold transition-all flex flex-col items-center gap-1 ${
                                        calcService === type.id 
                                        ? 'bg-white text-brand-600 shadow-sm ring-1 ring-slate-200' 
                                        : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    <span>{type.label}</span>
                                    <span className="text-xs font-normal opacity-80">₹{type.price}</span>
                                </button>
                            ))}
                        </div>
                        
                        {/* Dynamic Features List - Replaces Static Grid */}
                        <div className="mt-4 bg-slate-50 rounded-xl p-4 border border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Includes:</p>
                            <ul className="space-y-2">
                                {features[calcService].map((feature, index) => (
                                    <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
                                        <Check size={16} className="text-brand-500 shrink-0 mt-0.5" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between mb-3">
                            <label className="text-sm font-bold text-slate-700">Quantity</label>
                            <span className="text-sm font-bold text-brand-600">{calcQuantity} photos</span>
                        </div>
                        <input 
                            type="range" 
                            min="1" 
                            max="100" 
                            value={calcQuantity}
                            onChange={(e) => setCalcQuantity(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                            <span>1</span>
                            <span>50 (15% OFF)</span>
                            <span>100 (25% OFF)</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100 cursor-pointer hover:bg-slate-100 transition-colors" onClick={() => setCalcRush(!calcRush)}>
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${calcRush ? 'bg-red-100 text-red-600' : 'bg-slate-200 text-slate-400'}`}>
                                <Zap size={20} fill={calcRush ? "currentColor" : "none"} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-700 text-sm">Express Delivery</p>
                                <p className="text-xs text-slate-500">Get it in 2-4 hours (+50%)</p>
                            </div>
                        </div>
                        <div className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${calcRush ? 'bg-brand-600' : 'bg-slate-300'}`}>
                            <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-300 ${calcRush ? 'translate-x-6' : 'translate-x-0'}`}></div>
                        </div>
                    </div>
                </div>

                {/* Right: Summary */}
                <div className="flex-1 bg-secondary rounded-2xl p-8 text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                    
                    <div className="space-y-4 relative z-10">
                        <div className="flex justify-between text-slate-400 text-sm">
                            <span>Base Price ({prices[calcService]}/img)</span>
                            <span>₹{subtotal}</span>
                        </div>
                        {calcRush && (
                            <div className="flex justify-between text-red-300 text-sm">
                                <span className="flex items-center gap-1"><Zap size={12} /> Rush Fee</span>
                                <span>+₹{Math.floor(rushFee)}</span>
                            </div>
                        )}
                        {discountRate > 0 && (
                            <div className="flex justify-between text-green-400 text-sm font-bold">
                                <span className="flex items-center gap-1"><Tag size={12} /> Volume Discount ({discountRate * 100}%)</span>
                                <span>-₹{Math.floor(discountAmount)}</span>
                            </div>
                        )}
                        <div className="h-px bg-slate-800 my-2"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-baseline gap-2 mb-1">
                            <span className="text-sm text-slate-400 font-bold uppercase tracking-wider">Est. Total</span>
                        </div>
                        <div className="flex items-end gap-2 mb-6">
                            <span className="text-5xl font-bold tracking-tight text-white">₹{finalTotal}</span>
                            <span className="text-slate-400 text-sm mb-1.5">/ {calcQuantity} images</span>
                        </div>
                        <Link 
                            to={`/order?service=${calcService === 'basic' ? 's3' : calcService === 'pro' ? 's1' : 's2'}`}
                            className="block w-full bg-brand-600 hover:bg-brand-700 text-white text-center font-bold py-4 rounded-xl shadow-lg shadow-brand-600/20 transition-all active:scale-95 flex items-center justify-center gap-2 group"
                        >
                            Start Order <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <p className="text-center text-xs text-slate-500 mt-4">
                            *Final price may vary based on complex instructions.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Information Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
            {/* Turnaround */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                    <Clock className="text-brand-600" /> Turnaround Options
                </h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <span className="font-bold text-slate-700">Standard</span>
                        <span className="text-slate-500 text-sm">24 - 48 hrs</span>
                        <span className="font-bold text-green-600 text-sm">Free</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-brand-50 border border-brand-100 rounded-lg">
                        <span className="font-bold text-slate-900 flex items-center gap-2">Express <Zap size={14} className="fill-current text-brand-500" /></span>
                        <span className="text-slate-700 text-sm">4 - 6 hrs</span>
                        <span className="font-bold text-brand-600 text-sm">+ 50%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg opacity-75">
                        <span className="font-bold text-slate-700">Super Rush</span>
                        <span className="text-slate-500 text-sm">1 - 2 hrs</span>
                        <span className="font-bold text-slate-600 text-sm">+ 100%</span>
                    </div>
                </div>
            </div>

            {/* Bulk Discounts */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                    <Tag className="text-brand-600" /> Volume Discounts
                </h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <span className="text-slate-600">1 - 10 Images</span>
                        <span className="font-bold text-slate-900">Standard Rate</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <span className="text-slate-600">11 - 50 Images</span>
                        <span className="font-bold text-green-600">15% OFF</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <span className="text-slate-600">50+ Images</span>
                        <span className="font-bold text-green-600">25% OFF</span>
                    </div>
                    <p className="text-xs text-slate-400 pt-2">
                        *Discounts apply automatically in cart.
                    </p>
                </div>
            </div>
        </div>

        {/* B2B Banner */}
        <div className="bg-secondary rounded-3xl p-8 md:p-16 text-center mb-24 max-w-6xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2000')] opacity-10 bg-cover bg-center"></div>
            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Enterprise & High Volume</h2>
                <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
                    Need 500+ images edited monthly? Get a dedicated account manager, custom style guides, monthly billing, and API access.
                </p>
                <Link to="/support" className="inline-flex items-center gap-2 bg-white text-slate-900 px-8 py-3.5 rounded-full font-bold hover:bg-brand-50 transition-colors">
                    Contact Sales Team <ArrowRight size={18} />
                </Link>
            </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-24">
            <h2 className="text-3xl font-bold text-secondary text-center mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                        <button 
                            onClick={() => toggleFaq(index)}
                            className="w-full flex justify-between items-center p-5 text-left font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                        >
                            {faq.q}
                            {openFaq === index ? <ChevronUp size={20} className="text-brand-500" /> : <ChevronDown size={20} className="text-slate-400" />}
                        </button>
                        {openFaq === index && (
                            <div className="p-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-50 bg-slate-50/50">
                                {faq.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Pricing;