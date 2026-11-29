import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactContent from '@/components/contact/ContactContent';
import { eventData } from '@/data/eventData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Contact & Helpdesk | ${eventData.eventName} ${eventData.year}`,
  description: `Get in touch with Event Point Ranchi. Main Road, Ranchi, Jharkhand 834001. Call or WhatsApp +91 98765 43210 or email info@eventpointranchi.com.`,
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />
      <ContactContent />
      <Footer />
    </main>
  );
}
