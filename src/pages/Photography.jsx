import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { openWhatsApp, generateOrderCode } from '@/lib/whatsapp';
import { useWhatsApp } from '@/context/WhatsAppContext';
import { Camera, MapPin, Calendar, Clock, Users, MessageSquare } from 'lucide-react';

const PHOTOGRAPHY_IMAGES = [
  '/images/out1.png',
  '/images/out2.png',
  '/images/out3.png',
  '/images/out4.png'
];

export default function Photography() {
  const { phoneNumber } = useWhatsApp();
  const [photoForm, setPhotoForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    location: '',
    date: '',
    time: '',
    peopleCount: '',
    specialRequests: ''
  });

  const handlePhotoInput = (field, value) => {
    setPhotoForm(prev => ({ ...prev, [field]: value }));
  };

  const bookPhotography = () => {
    const code = generateOrderCode();
    const message = [
      `📸 OUTDOOR PHOTOGRAPHY BOOKING`,
      `Booking Code: ${code}`,
      '',
      `Name: ${photoForm.name}`,
      `Email: ${photoForm.email}`,
      `Phone: ${photoForm.phone}`,
      `Event Type: ${photoForm.eventType}`,
      `Location: ${photoForm.location}`,
      `Date: ${photoForm.date}`,
      `Time: ${photoForm.time}`,
      `Number of People: ${photoForm.peopleCount}`,
      '',
      `Special Requests: ${photoForm.specialRequests || 'None'}`,
      '',
      'Please confirm availability and pricing.'
    ].join('\n');

    openWhatsApp(phoneNumber, message);
  };

  const isFormValid = photoForm.name && photoForm.email && photoForm.phone && photoForm.eventType && photoForm.location && photoForm.date;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1800&q=80"
            alt="Outdoor Photography"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <p className="text-[11px] tracking-[0.3em] uppercase text-white/60 mb-4">
            Capture the Moment
          </p>
          <h1 className="font-serif text-5xl md:text-6xl mb-4">Outdoor Photography</h1>
          <p className="text-white/70 max-w-lg mx-auto">
            Professional outdoor photography services for weddings, events, and special occasions.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 mb-4">Our Work</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Explore our portfolio of outdoor photography, showcasing natural beauty and memorable moments.
            </p>
          </div>

          {/* Masonry-style Gallery */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {PHOTOGRAPHY_IMAGES.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="break-inside-avoid group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={image}
                  alt={`Photography sample ${index + 1}`}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 mb-4">Book Your Session</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Ready to capture your special moments? Fill out the form below and we'll get back to you with availability and pricing.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-neutral-100 p-8 md:p-12"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={photoForm.name}
                    onChange={(e) => handlePhotoInput('name', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={photoForm.email}
                    onChange={(e) => handlePhotoInput('email', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={photoForm.phone}
                    onChange={(e) => handlePhotoInput('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Event Type *
                  </label>
                  <select
                    value={photoForm.eventType}
                    onChange={(e) => handlePhotoInput('eventType', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Portrait">Portrait Session</option>
                    <option value="Family">Family Gathering</option>
                    <option value="Corporate">Corporate Event</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Location *
                </label>
                <input
                  type="text"
                  value={photoForm.location}
                  onChange={(e) => handlePhotoInput('location', e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                  placeholder="Venue or location address"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Date *
                  </label>
                  <input
                    type="date"
                    value={photoForm.date}
                    onChange={(e) => handlePhotoInput('date', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Time
                  </label>
                  <input
                    type="time"
                    value={photoForm.time}
                    onChange={(e) => handlePhotoInput('time', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    <Users className="w-4 h-4 inline mr-2" />
                    Number of People
                  </label>
                  <input
                    type="number"
                    value={photoForm.peopleCount}
                    onChange={(e) => handlePhotoInput('peopleCount', e.target.value)}
                    className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors"
                    placeholder="e.g., 2"
                    min="1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  Special Requests
                </label>
                <textarea
                  value={photoForm.specialRequests}
                  onChange={(e) => handlePhotoInput('specialRequests', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-neutral-200 focus:border-neutral-400 focus:outline-none transition-colors resize-none"
                  placeholder="Any special requirements, themes, or additional details..."
                />
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={bookPhotography}
                  disabled={!isFormValid}
                  className={`w-full py-4 px-8 text-[11px] tracking-[0.2em] uppercase font-medium transition-all ${
                    isFormValid
                      ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                      : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                  }`}
                >
                  Send Booking Request
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}