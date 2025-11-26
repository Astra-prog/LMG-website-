
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { CreditCard, Smartphone, Shield, Lock, AlertCircle, QrCode, Keyboard, Loader2 } from 'lucide-react';

interface LocationState {
  totalPayable: number;
  orderId: string;
}

const CheckoutPayment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId: paramOrderId } = useParams();
  
  const [paymentData, setPaymentData] = useState<LocationState | null>(null);

  // Hydrate state from Router Location OR Session Storage (Recover on refresh)
  useEffect(() => {
    const state = location.state as LocationState;
    
    if (state) {
        setPaymentData(state);
    } else {
        // Attempt recovery
        const stored = sessionStorage.getItem('checkout_data');
        if (stored) {
            const parsed = JSON.parse(stored);
            // If URL param exists and doesn't match stored, prefer URL param (but we lack price data there)
            // In a real app, we'd fetch price from API using paramOrderId. 
            // Here we fallback to stored if available.
            setPaymentData(parsed);
        } else {
            // Fallback for direct link without storage
            setPaymentData({
                orderId: paramOrderId || 'ORD-XXXX',
                totalPayable: 249 // Fallback price
            });
        }
    }
  }, [location.state, paramOrderId]);

  const totalPayable = paymentData?.totalPayable || 0;
  const orderId = paymentData?.orderId || 'ORD-LOADING';

  const [selectedMethod, setSelectedMethod] = useState<'UPI' | 'CARD' | 'RAZORPAY'>('UPI');
  const [upiMode, setUpiMode] = useState<'ID' | 'QR'>('ID');
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);

  // Card State
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate delay then navigate to processing
    setTimeout(() => {
        navigate('/checkout/processing', { 
            state: { 
                method: selectedMethod, 
                orderId, 
                amount: totalPayable 
            } 
        });
    }, 1500);
  };

  const handleRazorpayClick = () => {
      setShowRazorpayModal(true);
  };

  const handleRazorpayConfirm = () => {
      setShowRazorpayModal(false);
      handlePayment();
  };

  if (!paymentData && !paramOrderId) return <div className="p-10 text-center"><Loader2 className="animate-spin mx-auto" /> Loading payment details...</div>;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-2xl">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-secondary">Choose Payment Method</h1>
        <p className="text-slate-500 text-sm mt-1">Order ID: <span className="font-mono font-medium text-slate-700">{orderId}</span></p>
      </div>

      {/* Sticky Total Strip - Always Visible */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl flex justify-between items-center shadow-xl shadow-slate-200/50 mb-8 sticky top-[80px] z-40 border border-slate-800 ring-1 ring-white/10 backdrop-blur-xl">
          <div className="flex items-center gap-4">
              <div className="bg-brand-500 p-2.5 rounded-xl text-white shadow-lg shadow-brand-500/20">
                  <Lock size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-0.5">Total Payable</p>
                <p className="text-xs text-slate-500">Secure 256-bit SSL Encrypted</p>
              </div>
          </div>
          <span className="text-3xl font-bold tracking-tight">₹{totalPayable}</span>
      </div>

      <div className="space-y-4 mb-24">
        
        {/* UPI Accordion Card */}
        <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${selectedMethod === 'UPI' ? 'border-brand-500 shadow-lg ring-1 ring-brand-500/20 bg-white transform scale-[1.01]' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}>
            <div 
                className="p-5 flex items-center justify-between cursor-pointer select-none"
                onClick={() => setSelectedMethod('UPI')}
            >
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${selectedMethod === 'UPI' ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                        <Smartphone size={24} />
                    </div>
                    <div>
                        <h3 className={`font-bold text-lg ${selectedMethod === 'UPI' ? 'text-secondary' : 'text-slate-700'}`}>UPI</h3>
                        <p className="text-xs text-slate-500">Google Pay, PhonePe, Paytm</p>
                    </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${selectedMethod === 'UPI' ? 'border-brand-500 bg-brand-500' : 'border-slate-300'}`}>
                    {selectedMethod === 'UPI' && <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />}
                </div>
            </div>

            {/* UPI Expanded Content */}
            {selectedMethod === 'UPI' && (
                <div className="px-5 pb-6 animate-in slide-in-from-top-2 border-t border-slate-100 pt-5">
                    <div className="flex gap-2 mb-6 p-1 bg-slate-100 rounded-xl inline-flex w-full sm:w-auto">
                        <button 
                            onClick={() => setUpiMode('ID')}
                            className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${upiMode === 'ID' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Keyboard size={16} /> Enter UPI ID
                        </button>
                        <button 
                            onClick={() => setUpiMode('QR')}
                            className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${upiMode === 'QR' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <QrCode size={16} /> Scan QR Code
                        </button>
                    </div>

                    {upiMode === 'ID' ? (
                        <div className="space-y-4 max-w-md">
                            <div className="relative group">
                                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">UPI ID</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. mobile@upi"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    className="w-full border border-slate-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all bg-slate-50 focus:bg-white"
                                />
                                <span className="absolute right-3 top-[34px] text-xs font-bold text-green-600 hidden">Verified</span>
                            </div>
                            <p className="text-xs text-slate-500 flex items-center gap-1.5 bg-blue-50 text-blue-700 p-3 rounded-lg border border-blue-100">
                                <AlertCircle size={14} /> You will receive a collect request on your app.
                            </p>
                            <button 
                                onClick={handlePayment}
                                disabled={!upiId || isProcessing}
                                className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 rounded-xl transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} /> Sending Request...
                                    </>
                                ) : (
                                    `Verify & Pay ₹${totalPayable}`
                                )}
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center space-y-6 py-2 animate-in fade-in zoom-in-95 duration-300">
                             <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 relative group mx-auto">
                                 {/* Dynamic QR Code */}
                                 <img
                                    src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=lakshmigraphics@business&pn=LakshmiGraphics&am=${totalPayable}&cu=INR`}
                                    alt="Scan QR to Pay"
                                    className="w-52 h-52 mix-blend-multiply"
                                 />
                                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur-sm rounded-xl cursor-pointer">
                                     <span className="font-bold text-brand-600">Scan with any UPI App</span>
                                 </div>
                             </div>

                             <div className="text-center space-y-1">
                                 <p className="text-sm font-bold text-slate-700">Scan to pay <span className="text-xl text-brand-600">₹{totalPayable}</span></p>
                                 <div className="flex gap-2 justify-center opacity-60 grayscale hover:grayscale-0 transition-all pt-2">
                                     <div className="px-2 py-1 rounded bg-slate-100 text-[10px] font-bold text-slate-500 border border-slate-200">GPay</div>
                                     <div className="px-2 py-1 rounded bg-slate-100 text-[10px] font-bold text-slate-500 border border-slate-200">PhonePe</div>
                                     <div className="px-2 py-1 rounded bg-slate-100 text-[10px] font-bold text-slate-500 border border-slate-200">Paytm</div>
                                 </div>
                             </div>

                             <button
                                onClick={handlePayment}
                                disabled={isProcessing}
                                className="w-full max-w-xs bg-brand-500 hover:bg-brand-600 text-white font-bold py-3.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} /> Processing...
                                    </>
                                ) : (
                                    "I have paid successfully"
                                )}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>

        {/* Card Accordion Card */}
        <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${selectedMethod === 'CARD' ? 'border-brand-500 shadow-lg ring-1 ring-brand-500/20 bg-white transform scale-[1.01]' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}>
            <div 
                className="p-5 flex items-center justify-between cursor-pointer select-none"
                onClick={() => setSelectedMethod('CARD')}
            >
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${selectedMethod === 'CARD' ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                        <CreditCard size={24} />
                    </div>
                    <div>
                        <h3 className={`font-bold text-lg ${selectedMethod === 'CARD' ? 'text-secondary' : 'text-slate-700'}`}>Credit / Debit Card</h3>
                        <p className="text-xs text-slate-500">Visa, Mastercard, RuPay</p>
                    </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${selectedMethod === 'CARD' ? 'border-brand-500 bg-brand-500' : 'border-slate-300'}`}>
                    {selectedMethod === 'CARD' && <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />}
                </div>
            </div>

            {/* Card Expanded Content */}
            {selectedMethod === 'CARD' && (
                <div className="px-5 pb-6 animate-in slide-in-from-top-2 border-t border-slate-100 pt-5 space-y-5">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Card Number</label>
                        <div className="relative">
                            <input 
                                type="text" 
                                placeholder="0000 0000 0000 0000"
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value)}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors"
                            />
                            <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Expiry</label>
                            <input 
                                type="text" 
                                placeholder="MM / YY"
                                value={expiry}
                                onChange={(e) => setExpiry(e.target.value)}
                                className="w-full border border-slate-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">CVV</label>
                            <div className="relative">
                                <input 
                                    type="password" 
                                    placeholder="123"
                                    maxLength={3}
                                    value={cvv}
                                    onChange={(e) => setCvv(e.target.value)}
                                    className="w-full border border-slate-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors"
                                />
                                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Name on Card</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Rahul Kumar"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-slate-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50 focus:bg-white transition-colors"
                        />
                    </div>
                    <button 
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 rounded-xl transition-all active:scale-95 mt-2 shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isProcessing ? (
                            <>
                                <Loader2 className="animate-spin" size={20} /> Processing...
                            </>
                        ) : (
                            `Pay ₹${totalPayable} Securely`
                        )}
                    </button>
                    <div className="flex justify-center items-center gap-2 text-xs text-slate-400 mt-2 bg-slate-50 py-2 rounded-lg">
                        <Shield size={12} className="text-green-600" /> Secured by Razorpay 256-bit encryption
                    </div>
                </div>
            )}
        </div>

        {/* Razorpay Accordion Card */}
        <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${selectedMethod === 'RAZORPAY' ? 'border-brand-500 shadow-lg ring-1 ring-brand-500/20 bg-white transform scale-[1.01]' : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}`}>
             <div 
                className="p-5 flex items-center justify-between cursor-pointer select-none"
                onClick={() => setSelectedMethod('RAZORPAY')}
            >
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${selectedMethod === 'RAZORPAY' ? 'bg-brand-50 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                        <div className="font-black text-xs tracking-tighter">RZP</div>
                    </div>
                    <div>
                        <h3 className={`font-bold text-lg ${selectedMethod === 'RAZORPAY' ? 'text-secondary' : 'text-slate-700'}`}>Razorpay Secure</h3>
                        <p className="text-xs text-slate-500">Netbanking, Wallets & EMI</p>
                    </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${selectedMethod === 'RAZORPAY' ? 'border-brand-500 bg-brand-500' : 'border-slate-300'}`}>
                    {selectedMethod === 'RAZORPAY' && <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm" />}
                </div>
            </div>

            {/* Razorpay Expanded Content */}
            {selectedMethod === 'RAZORPAY' && (
                <div className="px-5 pb-6 animate-in slide-in-from-top-2 border-t border-slate-100 pt-5">
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-4">
                        <p className="text-sm text-blue-800 mb-1 font-medium">Redirecting to Gateway</p>
                        <p className="text-xs text-blue-600 leading-relaxed">
                            You will be redirected to the secure Razorpay payment gateway to complete your transaction.
                        </p>
                    </div>
                    <button 
                        onClick={handleRazorpayClick}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-all active:scale-95 shadow-lg"
                    >
                        Proceed to Razorpay
                    </button>
                </div>
            )}
        </div>

      </div>

      <div className="text-center text-xs text-slate-400 mt-12 pb-8">
          <p>&copy; 2024 Lakshmi Graphics Pvt Ltd. All rights reserved.</p>
      </div>

      {/* MOCK RAZORPAY MODAL */}
      {showRazorpayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-t-2xl sm:rounded-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 scale-100">
                <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-lg">L</div>
                        <div>
                            <p className="text-xs opacity-80 font-medium">Paying Lakshmi Graphics</p>
                            <p className="font-bold text-lg">₹{totalPayable}.00</p>
                        </div>
                    </div>
                    <button onClick={() => setShowRazorpayModal(false)} className="opacity-70 hover:opacity-100 text-xs font-bold uppercase tracking-wide bg-black/20 px-2 py-1 rounded">Cancel</button>
                </div>
                <div className="p-6 bg-slate-50">
                    <p className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider ml-1">Payment Options</p>
                    <div className="space-y-2">
                        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm cursor-pointer hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-3 group">
                            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs">G</div>
                            <span className="font-bold text-slate-700 group-hover:text-blue-700">Google Pay</span>
                        </div>
                        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm cursor-pointer hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-3 group">
                            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 font-bold text-xs">Pe</div>
                            <span className="font-bold text-slate-700 group-hover:text-purple-700">PhonePe</span>
                        </div>
                        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm cursor-pointer hover:border-blue-500 hover:shadow-md transition-all flex items-center gap-3 group">
                            <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 font-bold text-xs">C</div>
                            <span className="font-bold text-slate-700 group-hover:text-orange-700">Card / Netbanking</span>
                        </div>
                    </div>
                </div>
                <div className="p-4 bg-white border-t border-slate-100">
                    <button 
                        onClick={handleRazorpayConfirm}
                        className="w-full bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/20 hover:bg-green-700 active:scale-95 transition-all"
                    >
                        Simulate Payment Success
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPayment;
