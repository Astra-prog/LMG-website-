import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, MapPin, Star, Clock, BarChart3, CheckCircle, Navigation } from 'lucide-react';
import { Hub } from '../types';
import { REVIEWS } from '../constants';

interface HubDetailModalProps {
  hub: Hub | null;
  isOpen: boolean;
  onClose: () => void;
}

const HubDetailModal: React.FC<HubDetailModalProps> = ({ hub, isOpen, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !hub) return null;

  const getCapacityColor = (cap: string) => {
    switch(cap) {
        case 'Low': return 'text-green-600 bg-green-50 border-green-100';
        case 'Medium': return 'text-red-600 bg-red-50 border-red-100'; // Changed to Red for higher urgency
        case 'High': return 'text-secondary bg-gray-100 border-gray-200'; // Black/Gray for busy
        default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  }

  const capColor = getCapacityColor(hub.capacity);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white text-slate-800 rounded-full shadow-sm transition-all z-20 hover:scale-110 hover:rotate-90 duration-300"
        >
          <X size={24} />
        </button>

        {/* Hero Image Area */}
        <div className="h-64 w-full relative shrink-0">
            <img 
                src={hub.images?.[0] || `https://picsum.photos/seed/${hub.id}/800/400`} 
                alt={hub.name} 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 md:left-8 text-white right-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-wrap gap-2 mb-3">
                   {hub.badges.map((badge, i) => (
                       <span key={i} className="bg-brand-600 text-white px-2.5 py-0.5 rounded text-xs font-bold tracking-wide uppercase shadow-sm">
                           {badge}
                       </span>
                   ))}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-2">{hub.name}</h2>
                <p className="flex items-center gap-2 text-slate-200 font-medium">
                    <MapPin size={18} className="text-brand-400" /> {hub.location} <span className="text-slate-400">•</span> {hub.distance} away
                </p>
            </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 md:p-8 space-y-8 bg-white">
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-slate-100">
                <div className="bg-yellow-50 p-3 rounded-xl border border-yellow-100 transition-transform hover:scale-105">
                    <div className="flex items-center gap-2 mb-1 text-yellow-600">
                        <Star size={18} className="fill-current" />
                        <span className="font-bold text-lg">{hub.rating}</span>
                    </div>
                    <p className="text-xs text-yellow-800 font-medium">{hub.reviewCount} verified reviews</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 transition-transform hover:scale-105">
                    <div className="flex items-center gap-2 mb-1 text-blue-600">
                        <Clock size={18} />
                        <span className="font-bold text-lg">{hub.eta}</span>
                    </div>
                    <p className="text-xs text-blue-800 font-medium">Avg. Turnaround</p>
                </div>
                 <div className={`p-3 rounded-xl border transition-transform hover:scale-105 ${capColor}`}>
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                             <BarChart3 size={18} />
                             <span className="font-bold text-lg">{hub.capacity}</span>
                        </div>
                        {/* Visual Load Meter */}
                        <div className="flex gap-0.5 items-end h-4">
                            <div className={`w-1.5 rounded-sm transition-all ${hub.capacity === 'Low' || hub.capacity === 'Medium' || hub.capacity === 'High' ? 'h-2 bg-current' : 'h-1 bg-slate-300 opacity-30'}`}></div>
                            <div className={`w-1.5 rounded-sm transition-all ${hub.capacity === 'Medium' || hub.capacity === 'High' ? 'h-3 bg-current' : 'h-1 bg-slate-300 opacity-30'}`}></div>
                            <div className={`w-1.5 rounded-sm transition-all ${hub.capacity === 'High' ? 'h-4 bg-current' : 'h-1 bg-slate-300 opacity-30'}`}></div>
                        </div>
                    </div>
                    <p className="text-xs font-medium opacity-80">Current Load</p>
                </div>
                <a href={`https://www.google.com/maps/search/?api=1&query=${hub.coordinates.lat},${hub.coordinates.lng}`} target="_blank" rel="noreferrer" className="bg-slate-50 p-3 rounded-xl border border-slate-100 transition-transform hover:scale-105 hover:bg-slate-100 block">
                    <div className="flex items-center gap-2 mb-1 text-slate-600">
                         <Navigation size={18} />
                         <span className="font-bold text-lg">Directions</span>
                    </div>
                     <p className="text-xs text-slate-500 font-medium">View on Map</p>
                </a>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
                {/* Left Column: About & Services */}
                <div className="space-y-8 animate-in slide-in-from-left-4 duration-500 delay-100">
                    <div>
                        <h3 className="text-lg font-bold text-secondary mb-3 flex items-center gap-2">
                            About the Hub
                        </h3>
                        <p className="text-slate-600 leading-relaxed">
                            {hub.description || "This hub provides professional image enhancement services with a focus on quality and speed. Our team of experts ensures every photo meets high standards."}
                        </p>
                        
                        {/* Interactive Map Preview */}
                        <div className="mt-6 rounded-xl overflow-hidden border border-slate-200 h-48 relative group shadow-sm transform transition-all hover:shadow-md">
                           <iframe 
                             width="100%" 
                             height="100%" 
                             frameBorder="0" 
                             style={{ border: 0 }}
                             src={`https://maps.google.com/maps?q=${hub.coordinates.lat},${hub.coordinates.lng}&z=15&output=embed`}
                             allowFullScreen
                             title="Hub Location Map"
                             className="filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                           ></iframe>
                           <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
                            <a 
                                href={`https://www.google.com/maps/search/?api=1&query=${hub.coordinates.lat},${hub.coordinates.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute bottom-3 right-3 bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-md hover:bg-brand-600 hover:text-white transition-all hover:scale-105 flex items-center gap-1 z-10"
                            >
                                <Navigation size={12} /> Open Maps
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-lg font-bold text-secondary mb-3">Services Offered</h3>
                        <div className="flex flex-wrap gap-2">
                            {(hub.services || ['Portrait Retouching', 'Restoration', 'Product Photos']).map((service, i) => (
                                <span key={i} className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 transition-colors cursor-default">
                                    <CheckCircle size={14} className="text-brand-500" /> {service}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Photos & Reviews */}
                <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 delay-100">
                     {hub.images && hub.images.length > 1 && (
                        <div>
                            <h3 className="text-lg font-bold text-secondary mb-3">Gallery</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {hub.images.slice(1, 3).map((img, i) => (
                                    <img key={i} src={img} alt="Hub Interior" className="rounded-lg h-32 w-full object-cover border border-slate-100 hover:opacity-90 transition-opacity cursor-pointer hover:scale-[1.02] duration-300" />
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="text-lg font-bold text-secondary">Recent Reviews</h3>
                            <span className="text-xs text-brand-600 font-bold cursor-pointer hover:underline">View All</span>
                        </div>
                        <div className="space-y-3">
                            {REVIEWS.slice(0, 2).map((review, i) => (
                                <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all">
                                    <div className="flex gap-1 text-yellow-500 mb-1">
                                        {[...Array(5)].map((_, r) => (
                                            <Star key={r} size={12} fill={r < review.rating ? "currentColor" : "none"} />
                                        ))}
                                    </div>
                                    <p className="text-sm text-slate-600 italic mb-2">"{review.text}"</p>
                                    <div className="flex justify-between items-center text-xs text-slate-400">
                                        <span className="font-bold text-slate-600">{review.user}</span>
                                        <span>{review.service}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 md:p-6 border-t border-slate-100 bg-white/90 backdrop-blur-md rounded-b-2xl flex flex-col sm:flex-row justify-end gap-4 sticky bottom-0">
            <button 
                onClick={onClose} 
                className="px-6 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors hover:scale-105 duration-200"
            >
                Cancel
            </button>
            <Link 
                to={`/order?hub=${hub.id}`}
                className="relative overflow-hidden group px-8 py-3 bg-brand-600 text-white font-bold text-center rounded-xl shadow-lg shadow-brand-600/20 transition-all active:scale-95 flex items-center justify-center gap-2 hover:bg-brand-700 hover:shadow-brand-600/40 hover:-translate-y-1"
            >
                <span className="relative z-10 flex items-center gap-2">Select & Continue <Navigation size={18} className="rotate-90 transition-transform group-hover:translate-x-1" /></span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default HubDetailModal;