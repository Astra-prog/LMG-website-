
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { SERVICES, HUBS } from '../constants';
import { ChevronRight, Tag, ShieldCheck, MapPin, Clock, Layers, ArrowLeft, Receipt, AlertTriangle, ArrowRight } from 'lucide-react';

interface LocationState {
  orderId: string;
  serviceId: string;
  hubId: string;
  basePrice: number;
  instructions: string;
  fileCount: number;
}

const CheckoutReview: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  // Initialize orderData from state OR sessionStorage (recovery)
  const [orderData, setOrderData] = useState<LocationState>(() => {
    if (state) {
        // Save incoming state to storage
        sessionStorage.setItem('current_order', JSON.stringify(state));
        return state;
    }
    // Try recovery
    const stored = sessionStorage.getItem('current_order');
    return stored ? JSON.parse(stored) : {
        orderId: 'ORD-DEMO',
        serviceId: 's1',
        hubId: 'h1',
        basePrice: 199,
        instructions: '',
        fileCount: 1
    };
  });

  const service = SERVICES.find(s => s.id === orderData.serviceId);
  const hub = HUBS.find(h => h.id === orderData.hubId);

  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoStatus, setPromoStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  // Price Protection State
  const [isPriceModalOpen, setIsPriceModalOpen] = useState(false);
  const [newPriceData, setNewPriceData] = useState<{base: number, total: number} | null>(null);
  const [hasSimulatedCheck, setHasSimulatedCheck] = useState(false);

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'LAKSHMI20') {
      setDiscount(Math.floor(orderData.basePrice * 0.2));
      setPromoStatus('success');
    } else {
      setPromoStatus('error');
      setDiscount(0);
    }
  };

  const platformFee = 10;
  const taxes = Math.floor((orderData.basePrice - discount) * 0.18);
  const totalPayable = orderData.basePrice - discount + platformFee + taxes;

  const handleProceed = () => {
    // Persist the final calculated total for the next step
    const paymentData = { ...orderData, totalPayable, discount, taxes, platformFee };
    sessionStorage.setItem('checkout_data', JSON.stringify(paymentData));

    // SIMULATION: Protect against price staleness/changes
    const shouldSimulateChange = !hasSimulatedCheck && Math.random() > 0.5;

    if (shouldSimulateChange) {
        const surcharge = 40;
        const newBase = orderData.basePrice + surcharge;
        
        // Calculate what the new total would be
        const newTx = Math.floor((newBase - discount) * 0.18);
        const newTot = newBase - discount + platformFee + newTx;

        setNewPriceData({ base: newBase, total: newTot });
        setIsPriceModalOpen(true);
        setHasSimulatedCheck(true);
        return;
    }

    navigate('/checkout/payment', {
      state: paymentData
    });
  };

  const confirmPriceUpdate = () => {
      if (newPriceData) {
          setOrderData(prev => ({ ...prev, basePrice: newPriceData.base }));
          setIsPriceModalOpen(false);
      }
  };

  if (!service || !hub) return <div className="p-8 text-center">Invalid Order Details</div>;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-2xl mb-24 relative">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft size={20} className="text-slate-600" />
        </button>
        <h1 className="text-2xl font-bold text-secondary">Review Order</h1>
      </div>

      <div className="space-y-6">
        
        {/* 1. Service Details Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Service Details</span>
                <span className="text-xs font-mono font-bold text-slate-400">{orderData.orderId}</span>
            </div>
            <div className="p-5 flex gap-5">
                <img 
                    src={service.imageAfter} 
                    alt="Service" 
                    className="w-24 h-24 rounded-xl object-cover bg-slate-100 shadow-sm border border-slate-100" 
                />
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-xl text-secondary mb-1 truncate">{service.title}</h3>
                    <div className="flex flex-col gap-1.5 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                            <Layers size={14} className="text-brand-500" />
                            <span>{orderData.fileCount} image(s)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin size={14} className="text-brand-500" />
                            <span className="truncate">{hub.name}</span>
                        </div>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-xs font-bold">
                        <Clock size={12} /> ETA: {hub.eta}
                    </div>
                </div>
            </div>
            {orderData.instructions && (
                <div className="px-5 pb-5">
                    <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3 text-sm text-slate-700">
                        <span className="font-bold text-yellow-700 block text-xs mb-1 uppercase">Instructions</span>
                        "{orderData.instructions}"
                    </div>
                </div>
            )}
        </div>

        {/* 2. Promo Code Section */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
             <label className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                 <Tag size={16} className="text-brand-500" /> Have a promo code?
             </label>
             <div className="flex gap-3">
                <div className="relative flex-grow">
                    <input 
                        type="text" 
                        placeholder="Enter code (e.g. LAKSHMI20)" 
                        className={`block w-full px-4 py-3 border rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all shadow-sm ${promoStatus === 'error' ? 'border-red-300 bg-red-50' : 'border-slate-300'}`}
                        value={promoCode}
                        onChange={(e) => { setPromoCode(e.target.value); setPromoStatus('idle'); }}
                    />
                </div>
                <button 
                    onClick={handleApplyPromo}
                    className="bg-slate-900 hover:bg-brand-600 text-white px-6 py-2 rounded-xl text-sm font-bold transition-colors active:scale-95 shadow-md"
                >
                    Apply
                </button>
             </div>
             {promoStatus === 'success' && (
                 <div className="mt-2 text-xs font-bold text-green-600 flex items-center gap-1 animate-in slide-in-from-top-1 bg-green-50 p-2 rounded-lg border border-green-100">
                    <ShieldCheck size={14} /> Code applied! You saved ₹{discount}
                 </div>
             )}
             {promoStatus === 'error' && (
                 <p className="mt-2 text-xs font-bold text-red-500 animate-in slide-in-from-top-1 pl-1">Invalid or expired promo code</p>
             )}
        </div>

        {/* 3. Price Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex items-center gap-2">
                <Receipt size={16} className="text-slate-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Payment Summary</span>
            </div>
            <div className="p-5 space-y-3">
                <div className="flex justify-between text-slate-600">
                    <span>Item Total</span>
                    <span className="font-medium text-slate-900">₹{orderData.basePrice}</span>
                </div>
                
                {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                        <span className="flex items-center gap-1"><Tag size={14} /> Discount</span>
                        <span className="font-bold">-₹{discount}</span>
                    </div>
                )}

                <div className="flex justify-between text-slate-500 text-sm">
                    <span>Platform Fee</span>
                    <span>₹{platformFee}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-sm">
                    <span>Taxes (18% GST)</span>
                    <span>₹{taxes}</span>
                </div>
            </div>
            
            <div className="bg-slate-900 p-5 flex justify-between items-center text-white">
                <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-0.5">Total Payable</p>
                    <p className="text-2xl font-bold">₹{totalPayable}</p>
                </div>
                <div className="hidden md:block">
                     <button 
                        onClick={handleProceed}
                        className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-500/20 flex items-center gap-2 active:scale-95 transition-all"
                    >
                        Proceed to Payment <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>

        {/* Trust Badge */}
        <div className="flex gap-3 items-start p-4 bg-blue-50 rounded-xl border border-blue-100 text-blue-800">
            <div className="bg-white p-1.5 rounded-full shadow-sm shrink-0 mt-0.5">
                <ShieldCheck className="text-blue-600" size={18} />
            </div>
            <p className="text-xs leading-relaxed">
                <span className="font-bold block mb-0.5">100% Money Back Guarantee</span>
                Your payment is held securely in escrow until you approve the final enhanced image.
            </p>
        </div>

      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-[0_-5px_20px_rgba(0,0,0,0.1)] md:hidden z-50 pb-safe">
         <div className="flex gap-4 items-center">
            <div className="flex-1">
                <p className="text-xs text-slate-500 uppercase font-bold">Total</p>
                <p className="text-2xl font-bold text-secondary leading-none">₹{totalPayable}</p>
            </div>
            <button 
                onClick={handleProceed}
                className="flex-none bg-brand-500 hover:bg-brand-600 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
                Pay Now <ChevronRight size={18} />
            </button>
         </div>
      </div>

      {/* PRICE CHANGE MODAL */}
      {isPriceModalOpen && newPriceData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsPriceModalOpen(false)} />
            <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full relative z-10 overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="bg-yellow-50 p-6 flex flex-col items-center text-center border-b border-yellow-100">
                    <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-3">
                        <AlertTriangle size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-secondary">Price Update</h3>
                    <p className="text-sm text-slate-600 mt-1">
                        The total price has updated due to high demand at this hub.
                    </p>
                </div>
                
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 opacity-60">
                        <span className="text-sm font-bold text-slate-500 line-through">Old Total</span>
                        <span className="font-bold text-slate-500 line-through">₹{totalPayable}</span>
                    </div>
                    <div className="flex justify-center">
                        <div className="bg-slate-100 rounded-full p-1">
                            <ArrowRight size={16} className="text-slate-400 rotate-90" />
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-brand-50 rounded-xl border border-brand-100">
                        <span className="text-sm font-bold text-brand-900">New Total</span>
                        <span className="text-xl font-bold text-brand-600">₹{newPriceData.total}</span>
                    </div>
                </div>

                <div className="p-4 bg-slate-50 flex gap-3">
                    <button 
                        onClick={() => setIsPriceModalOpen(false)}
                        className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-200 rounded-xl transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={confirmPriceUpdate}
                        className="flex-1 py-3 bg-brand-500 text-white font-bold rounded-xl shadow-lg hover:bg-brand-600 transition-colors"
                    >
                        Accept & Continue
                    </button>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default CheckoutReview;
