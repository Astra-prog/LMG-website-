import React from 'react';
import { TrendingUp, Users, DollarSign, CheckCircle } from 'lucide-react';

const Partner: React.FC = () => {
  return (
    <div className="pb-20">
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
           <h1 className="text-4xl md:text-6xl font-bold mb-6">Grow your studio with Lakshmi Graphics</h1>
           <p className="text-xl text-slate-400 mb-8">Join India's fastest growing network of digital artists. We bring the orders, you bring the magic.</p>
           <button className="bg-brand-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-brand-600 transition-colors">Apply as Partner</button>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Steady Income', desc: 'Consistent flow of orders from your locality.', icon: DollarSign },
            { title: 'Zero Marketing', desc: 'We handle SEO, ads, and customer acquisition.', icon: TrendingUp },
            { title: 'Community', desc: 'Join a network of 500+ verified experts.', icon: Users },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-xl text-center">
               <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                 <item.icon />
               </div>
               <h3 className="font-bold text-lg mb-2">{item.title}</h3>
               <p className="text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 mt-20 max-w-4xl">
         <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold text-secondary">Requirements</h2>
              <ul className="space-y-4">
                {[
                  'Professional photo editing software (Photoshop/Lightroom)',
                  'Portfolio of previous work',
                  'Ability to meet 24h turnaround times',
                  'Valid GST number (for businesses)'
                ].map((req, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle className="text-brand-500 shrink-0 mt-1" size={20} />
                    <span className="text-slate-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full bg-slate-50 p-8 rounded-2xl">
              <h3 className="font-bold text-xl mb-4">Earnings Estimator</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span>Daily Orders</span>
                  <span className="font-bold">10</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-brand-500"></div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Avg. Order Value</span>
                  <span className="font-bold">₹250</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-slate-500 text-sm">Potential Monthly Earnings</p>
                <p className="text-4xl font-bold text-slate-900">₹75,000</p>
              </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Partner;