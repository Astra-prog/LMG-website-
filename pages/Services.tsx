import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(SERVICES.map(s => s.category)))];

  const filteredServices = filter === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === filter);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-secondary mb-4">Our Services</h1>
        <p className="text-slate-600">Professional grade editing for every need. Select a category to get started.</p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              filter === cat 
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' 
                : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredServices.map(service => (
          <div key={service.id} className="flex flex-col lg:flex-row bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="lg:w-1/2 h-64 lg:h-auto relative overflow-hidden group">
              <img 
                src={service.imageAfter} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />
            </div>
            <div className="p-8 flex flex-col justify-center lg:w-1/2">
               <div className="mb-4">
                 <span className="text-xs font-bold tracking-wider text-brand-500 uppercase">{service.category}</span>
                 <h3 className="text-2xl font-bold text-secondary mt-1">{service.title}</h3>
               </div>
               <p className="text-slate-600 mb-6">{service.description}</p>
               
               <div className="flex items-center justify-between mt-auto">
                 <div>
                   <p className="text-xs text-slate-400 uppercase">Starting at</p>
                   <p className="text-xl font-bold text-secondary">₹{service.priceStart}</p>
                 </div>
                 <Link 
                   to={`/order?service=${service.id}`}
                   className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white hover:bg-brand-500 transition-colors"
                 >
                   <ArrowRight size={20} />
                 </Link>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;