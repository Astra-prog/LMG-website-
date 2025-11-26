
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import { Loader2 } from 'lucide-react';

// Lazy Load Pages to reduce initial bundle size (Performance)
const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Hubs = lazy(() => import('./pages/Hubs'));
const Order = lazy(() => import('./pages/Order'));
const Track = lazy(() => import('./pages/Track'));
const Partner = lazy(() => import('./pages/Partner'));
const Support = lazy(() => import('./pages/Support'));
const Pricing = lazy(() => import('./pages/Pricing'));
const About = lazy(() => import('./pages/About'));
const CheckoutReview = lazy(() => import('./pages/CheckoutReview'));
const CheckoutPayment = lazy(() => import('./pages/CheckoutPayment'));
const CheckoutProcessing = lazy(() => import('./pages/CheckoutProcessing'));
const CheckoutResult = lazy(() => import('./pages/CheckoutResult'));

// Loading Fallback
const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center text-brand-500">
    <Loader2 size={40} className="animate-spin" />
  </div>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/hubs" element={<Hubs />} />
            <Route path="/order" element={<Order />} />
            <Route path="/track" element={<Track />} />
            <Route path="/partner" element={<Partner />} />
            <Route path="/support" element={<Support />} />
            <Route path="/pricing" element={<Pricing />} /> 
            <Route path="/about" element={<About />} />
            
            {/* Checkout Flow */}
            <Route path="/checkout/review" element={<CheckoutReview />} />
            <Route path="/checkout/payment" element={<CheckoutPayment />} />
            <Route path="/checkout/processing" element={<CheckoutProcessing />} />
            <Route path="/checkout/result" element={<CheckoutResult />} />
            
            {/* Fallback Pay Now Route */}
            <Route path="/orders/:orderId/pay-now" element={<CheckoutPayment />} />
          </Routes>
        </Suspense>
      </Layout>
    </HashRouter>
  );
};

export default App;
