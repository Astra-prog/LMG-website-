import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { HUBS } from '../constants';
import { Hub } from '../types';
import { MapPin, Star, Clock, Navigation, Info } from 'lucide-react';
import HubDetailModal from '../components/HubDetailModal';

const Hubs: React.FC = () => {
  const [selectedHub, setSelectedHub] = useState<Hub | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleHubClick = (hub: Hub) => {
    setSelectedHub(hub);
    setIsModalOpen(true);
  };

  const handleSelectHub = (e: React.MouseEvent, hubId: string) => {
    e.stopPropagation();
    navigate(`/order?hub=${hubId}`);
  };

  const handleViewDetails = (e: React.MouseEvent, hub: Hub) => {
    e.stopPropagation();
    handleHubClick(hub);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Modal */}
      <HubDetailModal
        hub={selectedHub}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Find a Hub Nearby</h1>
          <p className="text-slate-500 mt-2">Browse our verified network of photo enhancement studios.</p>
        </div>

        {HUBS.length > 0 && (
          <div className="flex w-full md:w-auto gap-2">
            <input type="text" placeholder="Search by City" className="w-full md:w-64 border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500" disabled />
          </div>
        )}
      </div>

      {HUBS.length > 0 && (
        <div className="bg-slate-100 w-full h-64 rounded-2xl mb-8 flex items-center justify-center border border-slate-200 relative overflow-hidden group shadow-inner">
          <div className="absolute inset-0 bg-[url('https://mt1.google.com/vt/lyrs=m&x=13&y=12&z=5')] opacity-20 bg-center mix-blend-multiply pointer-events-none"></div>
          <button className="relative z-10 bg-white text-slate-800 px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform hover:text-brand-600 hover:shadow-xl" disabled>
            <Navigation size={18} className="text-brand-600" /> Use My Location
          </button>
        </div>
      )}

      {HUBS.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HUBS.map((hub) => (
            <div
              key={hub.id}
              onClick={() => handleHubClick(hub)}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-200 transition-all duration-300 group cursor-pointer flex flex-col h-full"
            >
              {/* Hub Image Mock */}
              <div className="h-48 bg-slate-200 w-full relative overflow-hidden">
                <img
                  src={hub.images?.[0] || `https://picsum.photos/seed/${hub.id}/500/300`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt={hub.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-xs font-bold text-brand-600 shadow-sm">
                  {hub.distance} away
                </div>
                {hub.badges.includes('Verified') && (
                  <div className="absolute bottom-3 left-3 text-white flex items-center gap-1 text-xs font-bold bg-green-500/90 backdrop-blur px-2 py-1 rounded-md">
                    <span className="w-2 h-2 bg-white rounded-full"></span> Verified Hub
                  </div>
                )}
              </div>

              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-secondary mb-1 group-hover:text-brand-600 transition-colors">{hub.name}</h3>
                <p className="text-slate-500 text-sm mb-4 flex items-center gap-1"><MapPin size={14} /> {hub.location}</p>

                <div className="flex gap-4 text-sm text-slate-600 mb-6">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-500 fill-current" />
                    <span className="font-bold">{hub.rating}</span>
                    <span className="text-slate-400">({hub.reviewCount})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-blue-500" />
                    <span>{hub.eta}</span>
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex gap-3">
                  <button
                    onClick={(e) => handleViewDetails(e, hub)}
                    className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold py-2.5 rounded-lg transition-colors text-sm flex items-center justify-center gap-2 hover:text-brand-600 hover:shadow-sm active:scale-95 transform"
                  >
                    <Info size={16} /> View Details
                  </button>
                  <button
                    onClick={(e) => handleSelectHub(e, hub.id)}
                    className="flex-1 bg-secondary hover:bg-brand-600 text-white font-bold py-2.5 rounded-lg transition-colors text-sm shadow-md hover:shadow-lg transform active:scale-95"
                  >
                    Select Hub
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-20 text-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin size={48} className="text-slate-400" />
          </div>
          <h2 className="text-3xl font-bold text-slate-700 mb-4">No Hubs Available Yet</h2>
          <p className="text-slate-500 text-lg mb-8 max-w-lg mx-auto">
            We're expanding our network of verified photo enhancement studios. Check back soon or contact us to register your hub!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/support" className="inline-flex items-center gap-2 bg-brand-600 text-white px-8 py-3 rounded-full font-bold hover:bg-brand-700 transition-colors">
              Contact Support
            </Link>
            <Link to="/partner" className="inline-flex items-center gap-2 bg-white border-2 border-slate-300 text-slate-700 px-8 py-3 rounded-full font-bold hover:border-brand-600 hover:text-brand-600 transition-colors">
              Become a Partner
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hubs;