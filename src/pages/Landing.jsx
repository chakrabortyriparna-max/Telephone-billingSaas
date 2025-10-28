import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Star, Users } from 'lucide-react';
import Hero from '../components/Hero';
import LiveMetricsCarousel from '../components/LiveMetricsCarousel';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';
import ChatWidget from '../components/ChatWidget';

export default function Landing() {
  return (
    <div className="min-h-screen">
      <header className="py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full btn-warm flex items-center justify-center text-white shadow-md">TB</div>
            <div className="text-lg font-semibold">TelBilling</div>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="#features" className="text-sm text-muted">Features</Link>
            <Link to="#pricing" className="text-sm text-muted">Pricing</Link>
            <Link to="/login" className="px-4 py-2 rounded-md btn-warm soft-transition">Get Started</Link>
          </nav>
        </div>
      </header>

      <main>
        <Hero />

        {/* Live metrics carousel placed beneath the hero for instant social-proof */}
        <section className="py-8">
          <div className="max-w-6xl mx-auto">
            <LiveMetricsCarousel />
          </div>
        </section>

        <section id="features" className="py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6">Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Feature icon={<Phone />} title="Dialer & Call Simulation" desc="Real-time dialing UI with call timers and logs." />
              <Feature icon={<Users />} title="Customer Insights" desc="View customers, balances, and call patterns." />
              <Feature icon={<Star />} title="Beautiful Invoices" desc="Download PDF bills, pay, and manage invoices." />
            </div>
          </div>
        </section>

        <section id="pricing" className="py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6">Pricing</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card title="Starter" price="$0/mo" features={["Basic Dialer","50 calls/mo"]} />
              <Card title="Pro" price="$19/mo" features={["All Starter","Unlimited calls","Priority support"]} premium />
              <Card title="Business" price="$79/mo" features={["SLA","Multi-user","Advanced reports"]} />
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-semibold mb-6">What customers say</h2>
            <Testimonials />
          </div>
        </section>

        <section id="contact" className="py-16">
          <div className="max-w-4xl mx-auto">
            <ContactForm />
          </div>
        </section>

        {/* Floating chat widget */}
        <ChatWidget />
      </main>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="p-4 rounded-lg glass shadow-md">
      <div className="flex items-center gap-3"><div className="p-2 rounded-md bg-white/30">{icon}</div><div className="font-semibold">{title}</div></div>
      <div className="mt-2 text-sm text-muted">{desc}</div>
    </motion.div>
  );
}

function Card({ title, price, features = [], premium }) {
  return (
    <div className={`p-6 rounded-lg shadow-lg ${premium ? 'btn-warm text-white' : 'glass'}`}>
      <div className="text-lg font-semibold">{title}</div>
      <div className="text-2xl font-bold mt-2">{price}</div>
      <ul className="mt-4 space-y-1 text-sm">
        {features.map((f) => <li key={f}>• {f}</li>)}
      </ul>
      <div className="mt-4">
        <Link to="/login" className={`px-4 py-2 rounded-md ${premium ? 'bg-white text-black' : 'btn-warm text-white'}`}>Choose</Link>
      </div>
    </div>
  );
}
