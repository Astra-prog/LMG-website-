import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Upload, Check, AlertCircle, Sparkles, MapPin, ChevronRight, ArrowLeft, Clock, MessageSquare } from 'lucide-react';
import { SERVICES, HUBS } from '../constants';
import { Service, Hub } from '../types';

const steps = ['Upload', 'Services', 'Hub', 'Review'];

const Order: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(searchParams.get('service'));
  const [selectedHubId, setSelectedHubId] = useState<string | null>(searchParams.get('hub'));
  const [instructions, setInstructions] = useState('');

  const selectedService = SERVICES.find(s => s.id === selectedServiceId);
  const selectedHub = HUBS.find(h => h.id === selectedHubId);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files) as File[];
      setUploadedFiles(files);
      // Create previews
      const urls = files.map(file => URL.createObjectURL(file));
      setPreviewUrls(urls);
    }
  };

  const nextStep = () => setCurrentStep(p => Math.min(steps.length - 1, p + 1));
  const prevStep = () => setCurrentStep(p => Math.max(0, p - 1));

  const handleSubmitOrder = () => {
    // Generate a temporary Order ID
    const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);

    // Navigate to the Checkout Review page with order details in state
    navigate('/checkout/review', {
      state: {
        orderId,
        serviceId: selectedServiceId,
        hubId: selectedHubId,
        basePrice: selectedService?.priceStart || 0,
        instructions,
        fileCount: uploadedFiles.length || 1
      }
    });
  };

  // Initialize selectedHubId from URL if present
  useEffect(() => {
    const hubParam = searchParams.get('hub');
    if (hubParam) {
      setSelectedHubId(hubParam);
    }
  }, [searchParams]);

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Progress Bar */}
      <div className="max-w-3xl mx-auto mb-12">
        <div className="relative flex justify-between">
          {steps.map((step, idx) => (
            <div key={step} className="flex flex-col items-center relative z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${idx <= currentStep
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-200 text-slate-400'
                  }`}
              >
                {idx < currentStep ? <Check size={20} /> : idx + 1}
              </div>
              <span className={`mt-2 text-xs font-medium ${idx <= currentStep ? 'text-brand-600' : 'text-slate-400'}`}>
                {step}
              </span>
            </div>
          ))}
          {/* Connecting Line */}
          <div className="absolute top-5 left-0 w-full h-0.5 bg-slate-200 -z-0">
            <div
              className="h-full bg-brand-600 transition-all duration-300"
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-10 min-h-[400px]">

        {/* Step 1: Upload */}
        {currentStep === 0 && (
          <div className="space-y-6 text-center">
            <h2 className="text-2xl font-bold text-secondary">Upload your images</h2>
            <p className="text-slate-500">We accept JPG, PNG, and TIFF. Max 50MB.</p>

            <div className={`border-2 border-dashed rounded-xl p-10 transition-colors ${uploadedFiles.length > 0 ? 'border-brand-500 bg-brand-50' : 'border-slate-300 hover:border-brand-400'}`}>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-500">
                  <Upload size={32} />
                </div>
                <span className="font-bold text-lg text-slate-700">Click to upload or drag files here</span>
              </label>
            </div>

            {previewUrls.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mt-6">
                {previewUrls.map((url, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200">
                    <img src={url} alt="preview" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 2: Services & Instructions */}
        {currentStep === 1 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-secondary">Select Service</h2>
            {SERVICES.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SERVICES.map(service => (
                    <div
                      key={service.id}
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`cursor-pointer border rounded-xl p-4 flex gap-4 transition-all ${selectedServiceId === service.id
                          ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500'
                          : 'border-slate-200 hover:border-slate-300'
                        }`}
                    >
                      <img src={service.imageAfter} alt="" className="w-20 h-20 rounded-lg object-cover bg-slate-100" />
                      <div>
                        <h3 className="font-bold text-secondary">{service.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">{service.description}</p>
                        <p className="font-bold text-brand-600 mt-2">₹{service.priceStart}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageSquare size={20} className="text-brand-500" />
                    <label className="font-bold text-secondary text-lg">Special Instructions</label>
                  </div>
                  <p className="text-sm text-slate-500 mb-3">
                    Let our editors know specifically what you need (e.g., "Remove background", "Make skin tone warmer").
                  </p>
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl p-4 text-base placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 focus:bg-white transition-all outline-none resize-y min-h-[120px] shadow-sm"
                    placeholder="Type your instructions here..."
                    rows={4}
                  />
                </div>
              </>
            ) : (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles size={32} className="text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">No Services Available</h3>
                <p className="text-slate-500 mb-6">We're currently setting up our services. Please contact support to place an order.</p>
                <a href="/support" className="inline-flex items-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-full font-bold hover:bg-brand-700 transition-colors">
                  Contact Support
                </a>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Hub Selection */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-secondary">Choose a Hub</h2>

            {HUBS.length > 0 ? (
              <>
                {/* Redesigned Search Box */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-6 shadow-sm">
                  <label className="block text-sm font-bold text-slate-700 mb-3">Search Location</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-grow">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <MapPin className="text-slate-400" size={20} />
                      </div>
                      <input
                        type="text"
                        placeholder="Enter Pincode, City, or Area (e.g. Indiranagar)"
                        className="block w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl leading-5 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all shadow-sm"
                        disabled
                      />
                    </div>
                    <button className="bg-secondary hover:bg-gray-800 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg active:scale-95 shrink-0 flex items-center justify-center gap-2" disabled>
                      Search
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {HUBS.map(hub => (
                    <div
                      key={hub.id}
                      onClick={() => setSelectedHubId(hub.id)}
                      className={`cursor-pointer border rounded-xl p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition-all ${selectedHubId === hub.id ? 'border-brand-500 bg-brand-50 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                        }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-lg">{hub.name}</h3>
                          {hub.badges.includes('Verified') && <CheckCircleIcon />}
                        </div>
                        <p className="text-slate-500 text-sm flex items-center gap-1 mt-1">
                          <MapPin size={14} /> {hub.distance} • {hub.location}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-xs font-medium">
                          <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded">{hub.eta} turnaround</span>
                          <span className="text-yellow-500">★ {hub.rating} ({hub.reviewCount})</span>
                        </div>
                      </div>

                      <div className="text-right">
                        {selectedHubId === hub.id && <div className="text-brand-600 font-bold flex items-center gap-1 justify-end"><Check size={18} /> Selected</div>}
                      </div>
                    </div>
                  ))}
                </div>

                {selectedHub && selectedService && (
                  <div className="mt-6 bg-secondary text-white rounded-xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-lg animate-in fade-in slide-in-from-bottom-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-brand-600 p-3 rounded-full text-white shadow-lg shadow-brand-600/20">
                        <Sparkles size={20} fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Estimate</p>
                        <p className="text-2xl font-bold text-white">₹{selectedService.priceStart}</p>
                      </div>
                    </div>

                    <div className="hidden sm:block h-12 w-px bg-slate-700"></div>

                    <div className="flex items-center gap-4">
                      <div className="bg-blue-500 p-3 rounded-full text-white shadow-lg shadow-blue-500/20">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Delivery By</p>
                        <p className="text-xl font-bold text-white">{selectedHub.eta}</p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin size={32} className="text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">No Hubs Available</h3>
                <p className="text-slate-500 mb-6">We're currently expanding our network. Please contact support to place an order.</p>
                <a href="/support" className="inline-flex items-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-full font-bold hover:bg-brand-700 transition-colors">
                  Contact Support
                </a>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Review & Pay */}
        {currentStep === 3 && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-secondary">Review Order</h2>

            <div className="bg-slate-50 rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-slate-500">Service</span>
                <span className="font-medium">{selectedService?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Hub</span>
                <span className="font-medium">{selectedHub?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Est. Delivery</span>
                <span className="font-medium">{selectedHub?.eta}</span>
              </div>
              {instructions && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Instructions</span>
                  <span className="font-medium text-right max-w-[50%] truncate">{instructions}</span>
                </div>
              )}
              <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl text-brand-600">₹{selectedService?.priceStart}</span>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex gap-3">
              <AlertCircle className="text-blue-500 shrink-0" size={20} />
              <p className="text-sm text-blue-700">Lakshmi Graphics holds your payment in escrow until you approve the final image. 100% Money back guarantee.</p>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="mt-10 flex justify-between pt-6 border-t border-slate-100">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 font-medium text-slate-600 disabled:opacity-30 hover:text-brand-600 transition-colors"
          >
            <ArrowLeft size={20} /> Back
          </button>

          {currentStep === steps.length - 1 ? (
            <button
              onClick={handleSubmitOrder}
              className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-brand-500/20 transition-all"
            >
              Proceed to Payment
            </button>
          ) : (
            <button
              onClick={nextStep}
              disabled={
                (currentStep === 0 && uploadedFiles.length === 0) ||
                (currentStep === 1 && !selectedServiceId) ||
                (currentStep === 2 && !selectedHubId)
              }
              className="flex items-center gap-2 bg-secondary hover:bg-gray-800 text-white px-8 py-3 rounded-full font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const CheckCircleIcon = () => (
  <div className="bg-blue-100 text-blue-600 rounded-full p-0.5">
    <Check size={12} strokeWidth={3} />
  </div>
);

export default Order;