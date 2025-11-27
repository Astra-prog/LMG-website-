
import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, ArrowRight, RefreshCw, Download } from 'lucide-react';

const CheckoutResult: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || { status: 'failed', orderId: 'UNKNOWN' };
  const isSuccess = state.status === 'success';

  // Simple Confetti effect on mount for success
  useEffect(() => {
    if (isSuccess) {
       // In a real app, trigger canvas confetti here
    }
  }, [isSuccess]);

  const handleRetry = () => {
      // Explicitly navigate back to payment page with preserved details
      navigate('/checkout/payment', {
          state: {
              orderId: state.orderId,
              totalPayable: state.amount
          }
      });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-xl text-center">
      <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl ${isSuccess ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
         {isSuccess ? <CheckCircle size={48} strokeWidth={3} /> : <XCircle size={48} strokeWidth={3} />}
      </div>

      <h1 className="text-3xl font-bold text-secondary mb-2">
        {isSuccess ? 'Payment Successful!' : 'Payment Failed'}
      </h1>
      <p className="text-slate-500 mb-8 text-lg">
        {isSuccess 
            ? 'Your order has been placed and sent to the hub.' 
            : 'We could not verify your payment. Please try again.'}
      </p>

      <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100 text-left">
          <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Order ID</span>
              <span className="font-mono font-bold text-slate-700">{state.orderId}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Amount</span>
              <span className="font-bold text-slate-700">₹{state.amount}</span>
          </div>
          <div className="flex justify-between py-2 pt-4">
              <span className="text-slate-500">Transaction Ref</span>
              <span className="font-mono text-xs text-slate-600">{state.transactionId || 'N/A'}</span>
          </div>
      </div>

      {isSuccess ? (
        <div className="space-y-4">
             <Link 
                to={`/track?orderId=${state.orderId}&new=true`}
                className="block w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
             >
                 Track Your Order <ArrowRight size={20} />
             </Link>
             <button className="block w-full bg-white border border-slate-200 text-slate-600 font-bold py-4 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                 <Download size={18} /> Download Invoice
             </button>
        </div>
      ) : (
        <div className="space-y-4">
             <button 
                onClick={handleRetry}
                className="block w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
             >
                 <RefreshCw size={18} /> Retry Payment
             </button>
             <Link 
                to="/support"
                className="block w-full text-brand-600 font-bold py-2 hover:underline"
             >
                 Contact Support
             </Link>
        </div>
      )}
    </div>
  );
};

export default CheckoutResult;
