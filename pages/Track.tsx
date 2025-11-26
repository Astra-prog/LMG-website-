import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Circle, Package, Truck, PenTool, AlertCircle, CreditCard, ArrowRight } from 'lucide-react';

const Track: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId') || 'ORD-8821';
  
  // Mock status for demo
  const isNew = searchParams.get('new') === 'true';
  const statusParam = searchParams.get('status');
  const isPending = statusParam === 'pending';

  const activeStep = isPending ? 0 : (isNew ? 1 : 3);

  const timeline = [
    { label: 'Order Placed', date: 'Today, 10:30 AM', icon: Package },
    { label: 'Enhancement in Progress', date: isPending ? 'Waiting for Payment' : 'Today, 10:45 AM', icon: PenTool },
    { label: 'Quality Check', date: (isNew || isPending) ? 'Pending' : 'Today, 1:15 PM', icon: CheckCircle },
    { label: 'Ready for Download', date: (isNew || isPending) ? 'Pending' : 'Today, 1:30 PM', icon: Truck },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      
      {/* Payment Recovery Banner */}
      {isPending && (
        <div className="mb-8 bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm animate-in slide-in-from-top-4">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 shrink-0">
                    <AlertCircle size={24} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-amber-900">Payment Pending</h3>
                    <p className="text-sm text-amber-700 leading-tight">Complete your payment to start the process.</p>
                </div>
            </div>
            <Link 
                to={`/orders/${orderId}/pay-now`}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all active:scale-95"
            >
                <CreditCard size={18} /> Pay Now
            </Link>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-slate-900 p-6 text-white">
          <div className="flex justify-between items-start">
             <div>
               <p className="text-slate-400 text-sm uppercase tracking-wider font-bold">Order ID</p>
               <h1 className="text-3xl font-mono font-bold text-brand-400">{orderId}</h1>
             </div>
             <div className={`px-3 py-1 rounded-full text-xs font-bold ${isPending ? 'bg-amber-500 text-white' : 'bg-brand-500 text-white'}`}>
               {isPending ? 'Payment Pending' : (isNew ? 'In Progress' : 'Completed')}
             </div>
          </div>
        </div>

        <div className="p-8">
           <h2 className="text-lg font-bold mb-6">Order Timeline</h2>
           <div className="relative space-y-8 pl-2">
             {/* Vertical Line */}
             <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-slate-100"></div>

             {timeline.map((step, idx) => {
               const isActive = idx <= activeStep;
               const isCurrent = idx === activeStep;
               
               return (
                 <div key={idx} className="relative flex gap-4 items-start group">
                   <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm transition-colors ${isActive ? (isPending && idx > 0 ? 'bg-slate-200 text-slate-400' : 'bg-brand-500 text-white') : 'bg-slate-200 text-slate-400'}`}>
                     <step.icon size={18} />
                   </div>
                   <div className={`flex-1 pt-2 transition-opacity ${isActive ? 'opacity-100' : 'opacity-50'}`}>
                     <h3 className={`font-bold ${isCurrent ? 'text-brand-600' : 'text-secondary'}`}>{step.label}</h3>
                     <p className="text-sm text-slate-500">{step.date}</p>
                   </div>
                 </div>
               );
             })}
           </div>

           <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between items-center">
             <p className="text-sm text-slate-500">Need help?</p>
             <Link to="/support" className="text-brand-600 font-bold hover:underline flex items-center gap-1">
                Contact Support <ArrowRight size={16} />
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Track;