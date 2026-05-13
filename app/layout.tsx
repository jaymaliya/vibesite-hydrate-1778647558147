import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hydrate — Stay Hydrated. Stay Human.',
  description: 'Premium eco-conscious water bottles for active lifestyles. 24-hour temperature control, 100% recycled materials, leak-proof design.',
  keywords: 'water bottle, eco-friendly, sustainable, temperature control, hydration, fitness, wellness',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&family=Open+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* Sticky Glassmorphism Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{background:'rgba(10,22,40,0.85)', backdropFilter:'blur(20px)', borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-white hover:scale-105 transition-transform">Hydrate</a>
            <div className="hidden md:flex items-center gap-10">
              <a href="#benefits" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Benefits</a>
              <a href="#products" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Products</a>
              <a href="#testimonials" className="text-white/70 hover:text-white transition-colors text-sm font-medium">Reviews</a>
              <a href="#footer" className="text-white/70 hover:text-white transition-colors text-sm font-medium">About</a>
            </div>
            <a href="/checkout" className="px-7 py-3 rounded-full text-sm font-bold text-white hover:scale-105 transition-all shadow-lg" style={{background:'linear-gradient(135deg, #00A8E8, #00C9FF)'}}>
              Shop Now
            </a>
          </div>
        </nav>
        
        <div className="pt-20">
          {children}
        </div>
      </body>
    </html>
  );
}