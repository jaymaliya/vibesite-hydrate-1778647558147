export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section - Asymmetric Layout with Animated Orbs */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{background: 'linear-gradient(135deg, #0a1628 0%, #0f2847 50%, #1a3a5c 100%)'}}>
        {/* Animated background orbs */}
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse" style={{background: '#00A8E8'}} />
        <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full opacity-15 blur-2xl animate-pulse" style={{background: '#FFB703', animationDelay: '1s'}} />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 rounded-full opacity-10 blur-3xl animate-float" style={{background: '#00C9FF'}} />
        
        {/* Wave divider at bottom */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-full h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" style={{fill: '#F8F9FA'}} />
          </svg>
        </div>
        
        {/* Content - Asymmetric Grid */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-20">
          {/* Left Content - 7 columns */}
          <div className="lg:col-span-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium mb-8 animate-scale-in" style={{background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', backdropFilter: 'blur(8px)'}}>
              <span className="text-lg">⭐</span>
              <span>10,000+ Happy Customers</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-left delay-200">
              Stay Hydrated.<br/>Stay Human.
            </h1>
            <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-xl animate-fade-in-up delay-300">
              Experience the perfect blend of sustainable hydration and active wellness. Our eco-conscious water bottles keep you refreshed while protecting the planet.
            </p>
            <div className="flex gap-4 flex-wrap animate-fade-in-up delay-400">
              <a href="#products" className="px-9 py-4 rounded-full font-semibold text-white text-lg transition-all hover:scale-105 hover:shadow-2xl inline-block" style={{background: 'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
                Shop Now
              </a>
              <a href="#benefits" className="px-9 py-4 rounded-full font-semibold text-white/90 border-2 border-white/40 hover:bg-white/15 transition-all inline-block" style={{backdropFilter: 'blur(8px)'}}>
                Learn More
              </a>
            </div>
          </div>
          
          {/* Right Image - 5 columns */}
          <div className="lg:col-span-5 relative animate-scale-in delay-500">
            <div className="relative">
              <img src="/product-1.jpeg" alt="Hydrate Pro Bottle" className="w-full rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-700 animate-float" style={{filter: 'drop-shadow(0 30px 60px rgba(0,168,232,0.4))'}} />
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 px-6 py-4 rounded-2xl font-bold text-white text-lg shadow-xl animate-pulse" style={{background: 'linear-gradient(135deg, #FFB703, #FF9500)'}}>
                24hr Temperature Control
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section id="benefits" className="py-24 relative" style={{background: '#F8F9FA'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{color: '#1A1A1A'}}>Why Choose Hydrate</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{color: '#1A1A1A', opacity: 0.6}}>Built for people who demand the best in wellness and sustainability</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group p-8 rounded-3xl hover:scale-[1.02] transition-all duration-500 animate-fade-in-up delay-100" style={{background:'rgba(255,255,255,0.7)', border:'2px solid rgba(0,168,232,0.15)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)'}}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" style={{background:'linear-gradient(135deg, rgba(0,168,232,0.15), rgba(0,201,255,0.15))'}}>
                💧
              </div>
              <h3 className="font-bold text-xl mb-3" style={{color: '#1A1A1A'}}>Smart Hydration Tracking</h3>
              <p className="leading-relaxed" style={{color: '#1A1A1A', opacity: 0.65}}>Built-in time markers remind you to stay on top of your daily hydration goals effortlessly.</p>
            </div>

            <div className="group p-8 rounded-3xl hover:scale-[1.02] transition-all duration-500 animate-fade-in-up delay-200" style={{background:'rgba(255,255,255,0.7)', border:'2px solid rgba(0,168,232,0.15)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)'}}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" style={{background:'linear-gradient(135deg, rgba(0,168,232,0.15), rgba(0,201,255,0.15))'}}>
                ⚡
              </div>
              <h3 className="font-bold text-xl mb-3" style={{color: '#1A1A1A'}}>Temperature Control</h3>
              <p className="leading-relaxed" style={{color: '#1A1A1A', opacity: 0.65}}>Advanced insulation keeps cold drinks icy and hot drinks steaming for 24 hours straight.</p>
            </div>

            <div className="group p-8 rounded-3xl hover:scale-[1.02] transition-all duration-500 animate-fade-in-up delay-300" style={{background:'rgba(255,255,255,0.7)', border:'2px solid rgba(0,168,232,0.15)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)'}}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" style={{background:'linear-gradient(135deg, rgba(0,168,232,0.15), rgba(0,201,255,0.15))'}}>
                🌿
              </div>
              <h3 className="font-bold text-xl mb-3" style={{color: '#1A1A1A'}}>100% Eco-Friendly</h3>
              <p className="leading-relaxed" style={{color: '#1A1A1A', opacity: 0.65}}>Made from recycled materials with zero plastic waste, supporting a sustainable future.</p>
            </div>

            <div className="group p-8 rounded-3xl hover:scale-[1.02] transition-all duration-500 animate-fade-in-up delay-400" style={{background:'rgba(255,255,255,0.7)', border:'2px solid rgba(0,168,232,0.15)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)'}}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" style={{background:'linear-gradient(135deg, rgba(0,168,232,0.15), rgba(0,201,255,0.15))'}}>
                🔒
              </div>
              <h3 className="font-bold text-xl mb-3" style={{color: '#1A1A1A'}}>Leak-Proof Guarantee</h3>
              <p className="leading-relaxed" style={{color: '#1A1A1A', opacity: 0.65}}>Engineered seals ensure your bag stays dry while you focus on crushing your wellness goals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section id="products" className="py-24 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #0a1628 0%, #0f2847 100%)'}}>
        {/* Animated water drops */}
        <div className="absolute top-10 left-20 w-3 h-3 rounded-full opacity-30 animate-float" style={{background: '#00C9FF', animationDelay: '0.5s'}} />
        <div className="absolute top-40 right-40 w-4 h-4 rounded-full opacity-25 animate-float" style={{background: '#FFB703', animationDelay: '1.2s'}} />
        <div className="absolute bottom-20 left-1/3 w-2 h-2 rounded-full opacity-20 animate-float" style={{background: '#00A8E8', animationDelay: '2s'}} />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image gallery with thumbnails */}
            <div className="space-y-6 animate-fade-in-left">
              <div className="rounded-3xl overflow-hidden aspect-square relative group shadow-2xl">
                <img src="/product-1.jpeg" alt="Hydrate Pro Bottle Main" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-2xl overflow-hidden aspect-square cursor-pointer hover:ring-4 hover:ring-white/50 transition-all duration-300 shadow-lg">
                  <img src="/product-2.jpeg" alt="Hydrate Pro Angle 2" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square cursor-pointer hover:ring-4 hover:ring-white/50 transition-all duration-300 shadow-lg">
                  <img src="/product-3.jpeg" alt="Hydrate Pro Angle 3" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square cursor-pointer hover:ring-4 hover:ring-white/50 transition-all duration-300 shadow-lg">
                  <img src="/product-4.jpeg" alt="Hydrate Pro Angle 4" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              </div>
            </div>

            {/* Product details */}
            <div className="text-white space-y-8 animate-fade-in-up">
              <div className="flex items-center gap-3">
                {[1,2,3,4,5].map((s,i) => <span key={i} className="text-yellow-400 text-2xl">★</span>)}
                <span className="text-white/60 text-sm ml-2 font-medium">4.9 (2,847 reviews)</span>
              </div>
              
              <div>
                <h2 className="text-5xl font-bold mb-4">Hydrate Pro Bottle</h2>
                <p className="text-white/80 text-lg leading-relaxed">Lightweight, durable, and designed for every adventure. Our Hydrate Pro keeps your beverages at the perfect temperature for up to 24 hours, whether you're hitting the gym or exploring nature. Built from 100% recycled materials, every sip supports a healthier planet.</p>
              </div>
              
              <div className="flex items-baseline gap-5">
                <span className="text-5xl font-bold" style={{color: '#FFB703'}}>₹1,299</span>
                <span className="text-white/40 line-through text-2xl">₹1,899</span>
                <span className="px-4 py-1.5 rounded-full text-sm font-bold" style={{background: 'rgba(34,197,94,0.25)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.4)'}}>Save 32%</span>
              </div>

              {/* Key features */}
              <div className="space-y-4 py-4">
                {[
                  '24-hour temperature retention technology',
                  'Made from 100% recycled stainless steel',
                  'BPA-free and toxin-free materials',
                  'Leak-proof double-seal cap design',
                  'Ergonomic grip with anti-slip coating',
                  'Easy-clean wide mouth opening'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-4 animate-fade-in-up" style={{animationDelay: `${0.6 + i * 0.1}s`, opacity: 0}}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg" style={{background: 'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-white/85 text-base">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="flex gap-4 pt-2">
                <a href="/checkout" className="flex-1 py-5 rounded-full font-bold text-white text-lg hover:scale-105 hover:shadow-2xl transition-all text-center" style={{background: 'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
                  Buy Now — ₹1,299
                </a>
                <button className="px-7 py-5 rounded-full font-bold border-2 border-white/30 text-white hover:bg-white/15 transition-all text-2xl" style={{backdropFilter: 'blur(8px)'}}>
                  🛒
                </button>
              </div>

              {/* Trust signals */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15">
                {[
                  ['🚚','Free Delivery','On orders above ₹999'],
                  ['↩️','7-Day Returns','No questions asked'],
                  ['🔒','Secure Payment','256-bit SSL encryption']
                ].map(([icon,title,subtitle],i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl mb-2">{icon}</div>
                    <div className="text-white font-semibold text-sm mb-1">{title}</div>
                    <div className="text-white/40 text-xs leading-tight">{subtitle}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 relative" style={{background: '#F8F9FA'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl lg:text-5xl font-bold mb-5" style={{color: '#1A1A1A'}}>How Hydrate Works</h2>
            <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{color: '#1A1A1A', opacity: 0.6}}>From sustainable materials to your hands — transparency at every step</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection lines - desktop only */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-black/10 to-transparent" style={{top: '80px'}} />
            
            {[
              {step: '01', title: 'Eco-Sourced Materials', desc: 'We use 100% recycled stainless steel and plant-based packaging to minimize environmental impact.', icon: '🌱'},
              {step: '02', title: 'Precision Engineering', desc: 'Advanced vacuum insulation technology is crafted to maintain temperature for 24+ hours in any condition.', icon: '⚙️'},
              {step: '03', title: 'Direct to You', desc: 'Skip the middlemen — we deliver premium quality straight from our facility to your doorstep.', icon: '📦'}
            ].map((item, i) => (
              <div key={i} className="relative animate-fade-in-up" style={{animationDelay: `${i * 0.2}s`, opacity: 0}}>
                <div className="p-8 rounded-3xl h-full transition-all duration-500 hover:scale-[1.02]" style={{background:'rgba(255,255,255,0.8)', border:'2px solid rgba(0,168,232,0.15)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.08)'}}>
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-6 mx-auto shadow-lg" style={{background: 'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
                    {item.icon}
                  </div>
                  <div className="text-center">
                    <div className="text-6xl font-bold mb-4" style={{color: '#00A8E8', opacity: 0.3}}>{item.step}</div>
                    <h3 className="text-2xl font-bold mb-4" style={{color: '#1A1A1A'}}>{item.title}</h3>
                    <p className="leading-relaxed" style={{color: '#1A1A1A', opacity: 0.65}}>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials Section */}
      <section className="py-24 overflow-hidden relative" style={{background: 'linear-gradient(135deg, #0a1628 0%, #0f2847 100%)'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="text-6xl font-bold text-white mb-3">4.9 ★</div>
            <div className="text-white/60 text-lg">From 10,000+ verified buyers across India</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl transition-all duration-500 hover:scale-[1.02] animate-fade-in-up delay-100" style={{background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', opacity: 0}}>
              <div className="flex mb-5">
                {[1,2,3,4,5].map((s,j) => <span key={j} className="text-yellow-400 text-xl">★</span>)}
              </div>
              <p className="text-white/85 mb-8 leading-relaxed text-lg italic">"Hydrate transformed my fitness routine! The temperature control is incredible, and knowing it's eco-friendly makes me feel great about my choice."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-lg" style={{background:'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
                  P
                </div>
                <div>
                  <div className="text-white font-semibold">Priya</div>
                  <div className="text-white/40 text-sm">Mumbai · Verified Buyer ✓</div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl transition-all duration-500 hover:scale-[1.02] animate-fade-in-up delay-200" style={{background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', opacity: 0}}>
              <div className="flex mb-5">
                {[1,2,3,4,5].map((s,j) => <span key={j} className="text-yellow-400 text-xl">★</span>)}
              </div>
              <p className="text-white/85 mb-8 leading-relaxed text-lg italic">"Finally, a water bottle that keeps up with my lifestyle. Love the design, love the sustainability angle. Totally worth it!"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-lg" style={{background:'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
                  R
                </div>
                <div>
                  <div className="text-white font-semibold">Rahul</div>
                  <div className="text-white/40 text-sm">Delhi · Verified Buyer ✓</div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl transition-all duration-500 hover:scale-[1.02] animate-fade-in-up delay-300" style={{background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)', opacity: 0}}>
              <div className="flex mb-5">
                {[1,2,3,4,5].map((s,j) => <span key={j} className="text-yellow-400 text-xl">★</span>)}
              </div>
              <p className="text-white/85 mb-8 leading-relaxed text-lg italic">"Best purchase I've made for my wellness journey. It's durable, stylish, and I feel good supporting a brand that cares about the environment."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-lg" style={{background:'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
                  A
                </div>
                <div>
                  <div className="text-white font-semibold">Anita</div>
                  <div className="text-white/40 text-sm">Ahmedabad · Verified Buyer ✓</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #00A8E8 0%, #00C9FF 100%)'}}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl" style={{background: '#FFB703'}} />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl" style={{background: '#0a1628'}} />
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in-up">
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Transform Your Hydration?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
              Join 10,000+ health-conscious Indians who've made the switch to sustainable wellness.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-12">
              <a href="/checkout" className="px-12 py-5 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-2xl inline-block" style={{background: '#1A1A1A', color: '#fff'}}>
                Get Your Hydrate Pro — ₹1,299
              </a>
              <div className="flex items-center gap-2 text-white/90 font-medium">
                <span className="text-2xl">🎁</span>
                <span>Limited offer: Free delivery + eco-friendly gift wrap</span>
              </div>
            </div>
            
            <div className="flex justify-center gap-8 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-lg">✓</span>
                <span>Free shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">✓</span>
                <span>7-day returns</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">✓</span>
                <span>1-year warranty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t" style={{background: '#0a1628', borderColor: 'rgba(255,255,255,0.1)'}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="text-center md:text-left">
              <div className="text-3xl font-bold text-white mb-3">Hydrate</div>
              <p className="text-white/60 max-w-md leading-relaxed">Hydrate is committed to making sustainable wellness accessible to everyone who believes staying healthy starts with staying hydrated.</p>
            </div>
            <div className="flex gap-8 text-sm text-white/60">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Shipping Policy</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-center md:text-left">
            <div>
              <h4 className="text-white font-semibold mb-3">Our Mission</h4>
              <p className="text-white/50 text-sm leading-relaxed">Empowering active lifestyles while protecting our planet through sustainable innovation.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <p className="text-white/50 text-sm">Email: hello@hydrate.in</p>
              <p className="text-white/50 text-sm">Phone: +91 98765 43210</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-4 justify-center md:justify-start">
                {['Instagram', 'Facebook', 'Twitter'].map(social => (
                  <a key={social} href="#" className="text-white/50 hover:text-white transition-colors text-sm">{social}</a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-white/40 text-xs">
            © {new Date().getFullYear()} Hydrate. All rights reserved. Made with ❤️ in India.
          </div>
        </div>
      </footer>
    </main>
  );
}