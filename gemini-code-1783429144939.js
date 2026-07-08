import React, { useState } from 'react';
import { 
  Plane, Hotel, Ship, Users, CreditCard, Calendar, 
  MapPin, CheckCircle, Search, Smartphone, ShieldCheck, 
  Clock, RefreshCw, ChevronRight, Menu
} from 'lucide-react';

export default function MachTravelDashboard() {
  // Mock State for interactivity
  const [flightType, setFlightType] = useState('one-way');
  const [paymentMethod, setPaymentMethod] = useState('upi');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      
      {/* --- TOP NAVBAR --- */}
      <header className="bg-[#0f172a] text-white sticky top-0 z-50 px-6 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-xl font-bold tracking-wider text-orange-500">
            <span className="text-white">mach</span>travel.com
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#about" className="hover:text-white transition">About us</a>
            <a href="#offers" className="hover:text-white transition">Offers</a>
            <a href="#bookings" className="hover:text-white transition">My Bookings</a>
            <a href="#support" className="hover:text-white transition">Support</a>
          </nav>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <span className="hidden sm:inline text-slate-300">📞 +91 99583 30665</span>
          <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded font-medium transition text-white">
            Login / Signup
          </button>
        </div>
      </header>

      {/* --- SUB NAVIGATION TABS --- */}
      <div className="bg-white border-b flex gap-6 px-8 py-3 overflow-x-auto shadow-sm">
        <button className="flex items-center gap-2 text-orange-600 font-semibold border-b-2 border-orange-600 pb-1"><Plane size={18}/> Flight</button>
        <button className="flex items-center gap-2 text-slate-600 hover:text-orange-600 pb-1"><Hotel size={18}/> Hotel</button>
        <button className="flex items-center gap-2 text-slate-600 hover:text-orange-600 pb-1"><Ship size={18}/> Cruise</button>
        <button className="flex items-center gap-2 text-slate-600 hover:text-orange-600 pb-1"><Users size={18}/> MICE</button>
        <button className="flex items-center gap-2 text-slate-600 hover:text-orange-600 pb-1"><CreditCard size={18}/> Visa</button>
        <button className="flex items-center gap-2 text-slate-600 hover:text-orange-600 pb-1"><Calendar size={18}/> Holidays</button>
      </div>

      <main className="p-6 max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* ================= LEFT & CENTER COLUMN ================= */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Hero Banner Section */}
          <div className="relative bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-xl p-8 overflow-hidden min-h-[280px] flex flex-col justify-center shadow-lg">
            <div className="relative z-10 max-w-md">
              <h1 className="text-3xl font-extrabold mb-2 tracking-tight">Travel Beyond <span className="text-orange-400">Your Imagination</span></h1>
              <p className="text-slate-300 text-sm">Book flights, hotels, cruises and more with best prices & exclusive offers.</p>
            </div>
            {/* Visual placeholder representing the airplane graphic */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-20 lg:opacity-90 bg-contain bg-no-repeat bg-center bg-[url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80')]"></div>
          </div>

          {/* 02. FLIGHT SEARCH PANEL */}
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">02. Flight Search</h2>
            <div className="flex gap-4 mb-4 text-sm font-medium">
              {['one-way', 'round-trip', 'multi-city'].map((type) => (
                <label key={type} className="flex items-center gap-2 capitalize cursor-pointer">
                  <input type="radio" checked={flightType === type} onChange={() => setFlightType(type)} className="text-orange-500 focus:ring-orange-500" />
                  {type.replace('-', ' ')}
                </label>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="border p-3 rounded bg-slate-50">
                <label className="block text-xs text-slate-400 font-semibold uppercase">From</label>
                <input type="text" defaultValue="Delhi (DEL)" className="w-full bg-transparent font-medium focus:outline-none pt-1" />
              </div>
              <div className="border p-3 rounded bg-slate-50">
                <label className="block text-xs text-slate-400 font-semibold uppercase">To</label>
                <input type="text" defaultValue="Mumbai (BOM)" className="w-full bg-transparent font-medium focus:outline-none pt-1" />
              </div>
              <div className="border p-3 rounded bg-slate-50">
                <label className="block text-xs text-slate-400 font-semibold uppercase">Depart Date</label>
                <input type="date" defaultValue="2026-05-12" className="w-full bg-transparent font-medium focus:outline-none pt-1" />
              </div>
              <div className="border p-3 rounded bg-slate-50">
                <label className="block text-xs text-slate-400 font-semibold uppercase">Travellers & Class</label>
                <select className="w-full bg-transparent font-medium focus:outline-none pt-1">
                  <option>1 Traveller, Economy</option>
                  <option>2 Travellers, Business</option>
                </select>
              </div>
            </div>
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded transition shadow-md">
              Search Flights
            </button>
          </section>

          {/* 03. FLIGHT RESULTS LISTING */}
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">03. Flight Results</h2>
                <p className="text-xs text-slate-500 font-medium">Delhi (DEL) → Mumbai (BOM) • 12 May, 2026</p>
              </div>
              <span className="text-xs text-slate-400 font-medium">Showing 10 of 128 flights</span>
            </div>

            {/* Flight Result Row Sample */}
            <div className="space-y-3">
              {[
                { airline: 'IndiGo', dep: '06:10', arr: '08:25', duration: '2h 15m', stop: 'Non Stop', price: '₹3,250' },
                { airline: 'Air India', dep: '07:40', arr: '10:00', duration: '2h 20m', stop: 'Non Stop', price: '₹4,550' },
                { airline: 'Vistara', dep: '09:30', arr: '11:50', duration: '2h 20m', stop: 'Non Stop', price: '₹4,890' }
              ].map((flight, idx) => (
                <div key={idx} className="border rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4 hover:border-orange-200 transition">
                  <div className="font-bold text-slate-700 min-w-[80px]">{flight.airline}</div>
                  <div className="text-center">
                    <div className="text-base font-bold text-slate-900">{flight.dep}</div>
                    <div className="text-xs text-slate-400">DEL</div>
                  </div>
                  <div className="text-center min-w-[70px]">
                    <div className="text-xs font-semibold text-slate-500">{flight.duration}</div>
                    <div className="h-[2px] bg-slate-200 relative my-1">
                      <div className="absolute w-1.5 h-1.5 bg-orange-500 rounded-full top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2"></div>
                    </div>
                    <div className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">{flight.stop}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-base font-bold text-slate-900">{flight.arr}</div>
                    <div className="text-xs text-slate-400">BOM</div>
                  </div>
                  <div className="text-right flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 sm:gap-1">
                    <span className="text-lg font-extrabold text-slate-900">{flight.price}</span>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded transition">Book Now</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* ================= RIGHT COLUMN (HOTELS & UTILITIES) ================= */}
        <div className="space-y-6">
          
          {/* 04. HOTEL SEARCH CARD */}
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">04. Hotel Search</h2>
            <div className="space-y-3 mb-4">
              <div className="border p-2.5 rounded bg-slate-50">
                <label className="block text-[10px] text-slate-400 font-bold uppercase">Where</label>
                <div className="flex items-center gap-2 pt-0.5">
                  <MapPin size={14} className="text-slate-400"/>
                  <input type="text" defaultValue="Goa, India" className="w-full bg-transparent font-medium text-sm focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="border p-2.5 rounded bg-slate-50">
                  <label className="block text-[10px] text-slate-400 font-bold uppercase">Check-In</label>
                  <input type="date" defaultValue="2026-05-12" className="w-full bg-transparent font-medium text-xs focus:outline-none pt-0.5" />
                </div>
                <div className="border p-2.5 rounded bg-slate-50">
                  <label className="block text-[10px] text-slate-400 font-bold uppercase">Check-Out</label>
                  <input type="date" defaultValue="2026-05-15" className="w-full bg-transparent font-medium text-xs focus:outline-none pt-0.5" />
                </div>
              </div>
            </div>
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 rounded text-sm transition">
              Search Hotels
            </button>
          </section>

          {/* 06. HOTEL RESULTS LIST */}
          <section className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">06. Hotel Results</h2>
            <div className="space-y-4">
              {[
                { name: 'Taj Holiday Village Resort & Spa', rating: '4.7 Excellent', price: '₹8,999' },
                { name: 'The Leela Palace', rating: '4.8 Exceptional', price: '₹12,999' }
              ].map((hotel, idx) => (
                <div key={idx} className="flex gap-3 border-b pb-3 last:border-0 last:pb-0">
                  <div className="w-24 h-20 bg-slate-200 rounded-md shrink-0 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=150&q=80')]"></div>
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800 line-clamp-1">{hotel.name}</h3>
                      <span className="inline-block text-[10px] bg-slate-100 text-slate-600 font-semibold px-1.5 py-0.5 rounded mt-1">{hotel.rating}</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-xs text-slate-400">Per Night: <strong className="text-sm text-slate-900 font-extrabold">{hotel.price}</strong></span>
                      <button className="text-orange-500 hover:text-orange-600 font-bold text-xs flex items-center">View <ChevronRight size={14}/></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* --- BOTTOM SECTION: STEP-BY-STEP CHECKOUT & VALIDATION FLOW --- */}
      <section className="p-6 max-w-[1600px] mx-auto border-t mt-6">
        <h2 className="text-lg font-bold text-slate-700 mb-6 border-b pb-2">Checkout & Confirmation Preview Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 07. BOOKING SUMMARY */}
          <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 block mb-2 uppercase">07. Booking Summary</span>
              <h3 className="font-bold text-sm">Taj Holiday Village Resort & Spa</h3>
              <p className="text-xs text-slate-500 mb-3">Luxury Garden View | 2 Adults</p>
              <div className="border-t pt-2 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500"><span>Room Price (2 Nights)</span><span>₹17,998</span></div>
                <div className="flex justify-between text-slate-500"><span>Taxes & Fees</span><span>₹1,499</span></div>
              </div>
            </div>
            <div className="border-t pt-3 mt-4 flex justify-between items-center">
              <span className="font-bold text-sm text-slate-800">Total Amount</span>
              <span className="font-extrabold text-lg text-slate-900">₹19,497</span>
            </div>
          </div>

          {/* 08. TRAVELLER DETAILS */}
          <div className="bg-white p-5 rounded-xl border shadow-sm">
            <span className="text-xs font-bold text-slate-400 block mb-3 uppercase">08. Traveller Details</span>
            <div className="space-y-2 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name</label>
                <input type="text" defaultValue="Rahul Sharma" className="w-full border p-2 rounded bg-slate-50" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email ID</label>
                <input type="email" defaultValue="rahul.sharma@email.com" className="w-full border p-2 rounded bg-slate-50" />
              </div>
            </div>
          </div>

          {/* 09. PAYMENT GATEWAY */}
          <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-slate-400 block mb-3 uppercase">09. Payment Gateway</span>
              <div className="space-y-2 text-xs font-medium">
                {['upi', 'card', 'net-banking'].map((method) => (
                  <label key={method} className={`flex items-center justify-between p-2.5 border rounded cursor-pointer transition ${paymentMethod === method ? 'border-orange-500 bg-orange-50/50' : 'bg-slate-50'}`}>
                    <span className="flex items-center gap-2 capitalize">
                      <input type="radio" checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} className="text-orange-500 focus:ring-orange-500" />
                      {method.replace('-', ' ')}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded text-xs mt-4 transition shadow">
              Pay Securely
            </button>
          </div>

          {/* 10. BOOKING CONFIRMATION */}
          <div className="bg-white p-5 rounded-xl border shadow-sm flex flex-col items-center justify-center text-center">
            <span className="text-xs font-bold text-slate-400 block mb-4 uppercase w-full text-left">10. Confirmation</span>
            <div className="bg-emerald-100 p-3 rounded-full text-emerald-600 mb-3">
              <CheckCircle size={36} />
            </div>
            <h3 className="font-extrabold text-slate-800 text-base">Booking Confirmed!</h3>
            <p className="text-xs text-slate-400 mt-1">Your e-ticket & voucher have been dispatched.</p>
            <div className="bg-slate-50 border border-dashed rounded px-4 py-2 mt-3 text-xs font-mono text-slate-600">
              ID: MT2185490
            </div>
          </div>

        </div>
      </section>

      {/* --- FOOTER BRADING BRAND-BLOCK --- */}
      <footer className="bg-[#0f172a] text-slate-400 text-xs px-8 py-12 mt-12 grid grid-cols-1 md:grid-cols-4 gap-8 border-t border-slate-800">
        <div className="space-y-3">
          <div className="text-lg font-bold tracking-wider text-orange-500"><span className="text-white">mach</span>travel</div>
          <p className="text-slate-500 leading-relaxed">Your trusted travel companion for seamless flights, hotel bookings, luxury holiday cruises and simplified corporate transit management systems.</p>
        </div>
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-3 text-xs">Discover</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Domestic Flights</a></li>
            <li><li><a href="#" className="hover:text-white transition">International Hotels</a></li></li>
            <li><a href="#" className="hover:text-white transition">Holiday Dynamic Packages</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-3 text-xs">Legal Policy</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy Statement</a></li>
            <li><a href="#" className="hover:text-white transition">Cookie Preferences</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold uppercase tracking-wider mb-3 text-xs">Stay Updated</h4>
          <div className="flex gap-2">
            <input type="email" placeholder="Enter email" className="bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white w-full focus:outline-none focus:border-orange-500 text-xs" />
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-2 rounded text-xs transition">Join</button>
          </div>
        </div>
      </footer>

    </div>
  );
}