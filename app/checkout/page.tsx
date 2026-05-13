"use client";

import { useState, useEffect } from 'react';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 129900,
          currency: 'INR',
          customerDetails: formData,
        }),
      });

      const data = await response.json();

      if (razorpayLoaded && window.Razorpay) {
        const options = {
          key: data.key,
          amount: data.amount,
          currency: data.currency,
          name: 'Hydrate',
          description: 'Hydrate Pro Bottle',
          order_id: data.orderId,
          prefill: {
            name: formData.name,
            email: formData.email,
            contact: formData.phone,
          },
          theme: {
            color: '#00A8E8',
          },
          handler: function (response: any) {
            alert('Payment successful! Order ID: ' + response.razorpay_order_id);
            window.location.href = '/';
          },
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-24" style={{background: 'linear-gradient(135deg, #0a1628 0%, #0f2847 100%)'}}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-4">Complete Your Order</h1>
          <p className="text-white/70 text-lg">You're one step away from sustainable hydration</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="p-8 rounded-3xl animate-fade-in-left" style={{background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)'}}>
            <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
            
            <div className="flex gap-6 mb-8 pb-8 border-b border-white/10">
              <img src="/product-1.jpeg" alt="Hydrate Pro Bottle" className="w-24 h-24 rounded-xl object-cover" />
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg mb-2">Hydrate Pro Bottle</h3>
                <p className="text-white/60 text-sm mb-3">Premium insulated water bottle</p>
                <div className="flex items-center gap-2">
                  {[1,2,3,4,5].map((s,i) => <span key={i} className="text-yellow-400 text-sm">★</span>)}
                  <span className="text-white/50 text-xs">4.9 (2,847 reviews)</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-white/80">
                <span>Subtotal</span>
                <span>₹1,299</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Shipping</span>
                <span className="text-green-400">FREE</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Discount (32% OFF)</span>
                <span className="text-green-400">-₹600</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between text-white font-bold text-2xl">
                <span>Total</span>
                <span style={{color: '#FFB703'}}>₹1,299</span>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              {[
                '✓ Free delivery on all orders',
                '✓ 7-day no-questions-asked returns',
                '✓ 1-year warranty included',
                '✓ Secure 256-bit encrypted payment'
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-white/70">
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout Form */}
          <div className="p-8 rounded-3xl animate-fade-in-up delay-200" style={{background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)'}}>
            <h2 className="text-2xl font-bold text-white mb-6">Shipping Details</h2>
            
            <form onSubmit={handlePayment} className="space-y-5">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 transition-all"
                  style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', focusRing: '#00A8E8'}}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 transition-all"
                  style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)'}}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 transition-all"
                  style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)'}}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Delivery Address *</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 transition-all"
                  style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)'}}
                  placeholder="Street address, apartment, etc."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 transition-all"
                    style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)'}}
                    placeholder="Mumbai"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">State *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 transition-all"
                    style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)'}}
                    placeholder="Maharashtra"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  required
                  value={formData.pincode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl text-white focus:outline-none focus:ring-2 transition-all"
                  style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)'}}
                  placeholder="400001"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !razorpayLoaded}
                className="w-full py-4 rounded-full font-bold text-white text-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl mt-6"
                style={{background: 'linear-gradient(135deg, #00A8E8, #00C9FF)'}}
              >
                {loading ? 'Processing...' : 'Proceed to Payment — ₹1,299'}
              </button>

              <p className="text-white/50 text-xs text-center mt-4">
                By placing this order, you agree to our Terms of Service and Privacy Policy
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}