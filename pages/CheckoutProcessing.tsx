
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Lock, Server, Wifi } from 'lucide-react';

const CheckoutProcessing: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || {};
  
  const [progress, setProgress] = useState(0);
  const [statusStep, setStatusStep] = useState(0);

  const statusMessages = [
    { text: "Encrypting transaction details...", icon: Lock },
    { text: "Contacting payment gateway...", icon: Wifi },
    { text: "Verifying with your bank...", icon: Server },
    { text: "Finalizing order...", icon: ShieldCheck }
  ];

  useEffect(() => {
    // Simulate progress bar
    const timer = setInterval(() => {
      setProgress((prev) => {
        const increment = Math.random() * 15;
        const next = prev + increment;
        
        // Update status message based on progress
        if (next > 25 && next < 50) setStatusStep(1);
        if (next > 50 && next < 75) setStatusStep(2);
        if (next > 75) setStatusStep(3);

        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, 800);

    // Simulate network request completion
    const redirectTimer = setTimeout(() => {
        // Random fail chance for demo purposes (10%)
        const isSuccess = Math.random() > 0.1;
        navigate('/checkout/result', { 
            state: { 
                status: isSuccess ? 'success' : 'failed',
                orderId: state.orderId,
                amount: state.amount,
                transactionId: 'TXN-' + Date.now()
            } 
        });
    }, 4500);

    return () => {
      clearInterval(timer);
      clearTimeout(redirectTimer);
    };
  }, [navigate, state]);

  const CurrentIcon = statusMessages[statusStep].icon;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center max-w-lg mx-auto">
      
      {/* Animation Container */}
      <div className="relative w-32 h-32 mb-10">
         {/* Outer pulsing rings */}
         <div className="absolute inset-0 bg-brand-500/20 rounded-full animate-ping opacity-75"></div>
         <div className="absolute inset-4 bg-brand-500/30 rounded-full animate-pulse"></div>
         
         {/* Spinning Border */}
         <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
         <div className="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin duration-1000"></div>
         
         {/* Center Icon */}
         <div className="absolute inset-0 flex items-center justify-center text-brand-600 bg-white rounded-full m-2 shadow-sm z-10">
            <CurrentIcon size={40} className="animate-bounce duration-[2000ms]" />
         </div>
      </div>
      
      {/* Text Content */}
      <h1 className="text-2xl md:text-3xl font-bold text-secondary mb-2 transition-all">
        Processing Payment
      </h1>
      
      <div className="h-8 mb-8 overflow-hidden">
        <p className="text-slate-500 font-medium animate-in slide-in-from-bottom-2 fade-in duration-300" key={statusStep}>
            {statusMessages[statusStep].text}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 rounded-full h-3 mb-10 overflow-hidden shadow-inner border border-slate-200">
          <div 
            className="bg-gradient-to-r from-brand-400 to-brand-600 h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(249,115,22,0.5)]"
            style={{ width: `${progress}%` }}
          >
            <div className="w-full h-full opacity-30 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[progress-stripes_1s_linear_infinite]"></div>
          </div>
      </div>
      
      {/* Warning Box */}
      <div className="bg-slate-50 border border-slate-200 text-slate-600 px-6 py-4 rounded-2xl flex items-center gap-4 text-left shadow-sm max-w-sm">
          <div className="bg-white p-2 rounded-full shadow-sm shrink-0">
              <Lock size={20} className="text-brand-500" />
          </div>
          <div>
              <p className="font-bold text-sm text-slate-800">Secure Transaction</p>
              <p className="text-xs mt-0.5 text-slate-500">Please do not close this window or press back to avoid double charges.</p>
          </div>
      </div>
      
      <style>{`
        @keyframes progress-stripes {
            from { background-position: 1rem 0; }
            to { background-position: 0 0; }
        }
      `}</style>
    </div>
  );
};

export default CheckoutProcessing;
