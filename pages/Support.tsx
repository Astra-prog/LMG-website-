import React, { useState } from 'react';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { getSmartAssistantResponse } from '../services/geminiService';

const Support: React.FC = () => {
    const [query, setQuery] = useState('');
    const [aiResponse, setAiResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAskAI = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!query) return;
        setLoading(true);
        const response = await getSmartAssistantResponse(query);
        setAiResponse(response);
        setLoading(false);
    }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold text-secondary mb-8 text-center">How can we help you?</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
         <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
            <MessageCircle className="mx-auto text-brand-500 mb-4" size={32} />
            <h3 className="font-bold">WhatsApp Chat</h3>
            <p className="text-sm text-slate-500 mb-4">Instant responses 9am - 9pm</p>
            <button className="text-brand-600 font-bold text-sm hover:underline">Start Chat</button>
         </div>
         <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
            <Mail className="mx-auto text-brand-500 mb-4" size={32} />
            <h3 className="font-bold">Email Us</h3>
            <p className="text-sm text-slate-500 mb-4">Resolutions within 24 hrs</p>
            <button className="text-brand-600 font-bold text-sm hover:underline">help@lakshmigraphics.in</button>
         </div>
         <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
            <Phone className="mx-auto text-brand-500 mb-4" size={32} />
            <h3 className="font-bold">Call Support</h3>
            <p className="text-sm text-slate-500 mb-4">For urgent order issues</p>
            <button className="text-brand-600 font-bold text-sm hover:underline">1800-LAKSHMI</button>
         </div>
      </div>

      {/* AI Support Section */}
      <div className="bg-gradient-to-br from-brand-50 to-white p-8 rounded-2xl border border-brand-100">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Ask Lakshmi AI
          </h2>
          <form onSubmit={handleAskAI} className="flex gap-2 mb-4">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., What happens if I'm not happy with the result?"
                className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-brand-500 focus:outline-none"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold disabled:opacity-70"
              >
                  {loading ? 'Thinking...' : 'Ask'}
              </button>
          </form>
          {aiResponse && (
              <div className="bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                  <p className="text-slate-700">{aiResponse}</p>
              </div>
          )}
      </div>

      <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
              <details className="bg-white p-4 rounded-lg border border-slate-200">
                  <summary className="font-bold cursor-pointer">Is my data safe?</summary>
                  <p className="mt-2 text-slate-600">Absolutely. We use bank-grade encryption. Your photos are deleted from our servers 7 days after delivery.</p>
              </details>
              <details className="bg-white p-4 rounded-lg border border-slate-200">
                  <summary className="font-bold cursor-pointer">How do I get a refund?</summary>
                  <p className="mt-2 text-slate-600">If you are not satisfied with the revisions, you can request a full refund within 3 days of delivery via the order page.</p>
              </details>
          </div>
      </div>
    </div>
  );
};

export default Support;