import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Heart, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">We are Lakshmi Graphics.</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We are building India's largest hyperlocal network of digital artists. 
            Combining the convenience of AI with the craftsmanship of local studios.
          </p>
        </div>
        {/* Background Map Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </section>

      {/* Stats */}
      <section className="py-10 border-b border-slate-100 bg-white">
          <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  <div>
                      <p className="text-4xl font-bold text-brand-500 mb-1">12</p>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Cities</p>
                  </div>
                  <div>
                      <p className="text-4xl font-bold text-brand-500 mb-1">50+</p>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Partner Hubs</p>
                  </div>
                  <div>
                      <p className="text-4xl font-bold text-brand-500 mb-1">10k+</p>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Happy Users</p>
                  </div>
                  <div>
                      <p className="text-4xl font-bold text-brand-500 mb-1">4.8</p>
                      <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Avg Rating</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
          <div className="container mx-auto px-4 max-w-5xl">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                  <div>
                      <h2 className="text-3xl font-bold text-secondary mb-6">The Problem with Online Editing</h2>
                      <p className="text-slate-600 mb-4 leading-relaxed">
                          Before Lakshmi Graphics, you had two choices: use cheap, low-quality AI filters that made everyone look plastic, or hire expensive freelancers online who took days to deliver.
                      </p>
                      <p className="text-slate-600 mb-4 leading-relaxed">
                          Meanwhile, thousands of talented photo studio owners across India were losing business. They had the skills, but no digital reach.
                      </p>
                      <p className="text-slate-600 font-medium">
                          We decided to bridge this gap.
                      </p>
                  </div>
                  <div className="relative group">
                      <div className="absolute inset-0 bg-brand-500 rounded-3xl transform rotate-3 group-hover:rotate-1 transition-transform"></div>
                      <img 
                        src="https://images.unsplash.com/photo-1603574670812-d245608802b9?auto=format&fit=crop&q=80&w=800" 
                        alt="Team working" 
                        className="relative rounded-3xl shadow-lg"
                      />
                  </div>
              </div>
          </div>
      </section>

      {/* Mission Grid */}
      <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-secondary">Our Core Values</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                          <MapPin size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-secondary mb-3">Hyperlocal First</h3>
                      <p className="text-slate-600">We route orders to the nearest qualified hub. This supports local businesses and ensures culturally relevant editing styles.</p>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center mb-6">
                          <Heart size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-secondary mb-3">Human Quality</h3>
                      <p className="text-slate-600">AI is a tool, not the artist. Every image is verified by a human expert before it reaches you.</p>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6">
                          <Award size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-secondary mb-3">Trust & Safety</h3>
                      <p className="text-slate-600">We treat your memories with respect. Robust privacy controls and a 100% money-back guarantee.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* CTA */}
      <section className="py-20 container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-8">Be part of our journey</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link to="/hubs" className="bg-brand-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-brand-600 transition-colors">
                Find a Hub Near You
             </Link>
             <Link to="/partner" className="bg-white border border-slate-300 text-slate-700 px-8 py-3 rounded-full font-bold hover:border-brand-500 hover:text-brand-600 transition-colors">
                Join as Partner
             </Link>
          </div>
      </section>
    </div>
  );
};

export default About;