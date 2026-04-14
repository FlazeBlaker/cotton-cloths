import { useState } from 'react';
import { MapPin, Send, Phone, Mail, Clock, Store } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('Thank you for your wholesale inquiry! We\'ll get back to you within 24 hours with pricing details.');
      setFormData({ name: '', email: '', company: '', message: '' });

      // Clear message after 5 seconds
      setTimeout(() => setSubmitMessage(''), 5000);
    }, 1000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone Call',
      desc: 'Direct business line',
      action: null,
      text: '+91 98765 43210',
      highlight: false
    },
    {
      icon: Store,
      title: 'Visit Our Store',
      desc: 'Fortune Art Gallery, Erandavana, Pune',
      action: null,
      text: 'Get Directions',
      highlight: false
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Wholesale Focus */}
      <section className="relative bg-premium-cream py-24 overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-premium-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-premium-beige/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-2 text-premium-gold mb-4">
            <span className="w-8 h-px bg-premium-gold"></span>
            <span className="text-sm font-medium uppercase tracking-[0.2em]">
              Wholesale Inquiries
            </span>
            <span className="w-8 h-px bg-premium-gold"></span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-premium-text mb-4 md:mb-6 tracking-wide">
            Contact Us for Wholesale Pricing
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-premium-text-secondary max-w-3xl mx-auto leading-relaxed font-light">
            Are you a retail shop owner, reseller, or bulk buyer?
            <span className="block text-premium-gold font-medium mt-2">
              Get in touch for wholesale catalog, pricing, and MOQ details.
            </span>
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <div className={`group relative bg-white rounded-sm p-6 transition-all duration-300 h-full ${
                method.highlight
                  ? 'bg-premium-gold/5'
                  : ''
              }`}>
                <div className="relative">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                    method.highlight
                      ? 'bg-premium-gold text-white'
                      : 'bg-premium-gold/10 group-hover:bg-premium-gold group-hover:text-white'
                  }`}>
                    <method.icon size={24} className={method.highlight ? 'text-white' : 'text-premium-gold group-hover:text-white'} />
                  </div>

                  <h3 className="text-lg font-semibold text-premium-text mb-1">
                    {method.title}
                  </h3>
                  <p className="text-premium-text-secondary mb-4 font-light text-sm">
                    {method.desc}
                  </p>

                  {method.action && (
                    <button
                      onClick={method.action}
                      className="w-full bg-premium-gold text-premium-text font-medium py-2.5 px-4 rounded-lg hover:bg-premium-gold-dark transition-all duration-300 text-sm"
                    >
                      {method.text}
                    </button>
                  )}

                  {!method.action && (
                    <a
                      href={method.text === 'Get Directions' ? 'https://maps.google.com' : `tel:${method.text.replace(/\s/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full btn-secondary text-center text-sm py-2.5"
                    >
                      {method.text}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-sm p-8 md:p-10">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-light text-premium-text mb-3">
                Send Wholesale Inquiry
              </h2>
              <p className="text-premium-text-secondary font-light text-sm">
                Fill out the form below and our wholesale team will get back to you with pricing, MOQ, and catalog within 24 hours.
              </p>
            </div>

            {submitMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-4 bg-premium-gold/10 border border-premium-gold/30 rounded-sm text-premium-text flex items-start space-x-3"
              >
                <div className="w-5 h-5 bg-premium-gold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Send size={12} className="text-white" />
                </div>
                <span className="font-medium text-sm">{submitMessage}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-premium-text mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-premium-beige rounded-lg focus:outline-none focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/10 transition-all font-light text-premium-text placeholder:text-premium-text-light text-sm"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-premium-text mb-2">
                  Business Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-premium-beige rounded-lg focus:outline-none focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/10 transition-all font-light text-premium-text placeholder:text-premium-text-light text-sm"
                  placeholder="your@business.com"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-premium-text mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-premium-beige rounded-lg focus:outline-none focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/10 transition-all font-light text-premium-text placeholder:text-premium-text-light text-sm"
                  placeholder="Your business name"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-premium-text mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-premium-beige rounded-lg focus:outline-none focus:border-premium-gold focus:ring-2 focus:ring-premium-gold/10 transition-all resize-none font-light text-premium-text placeholder:text-premium-text-light text-sm"
                  placeholder="Tell us about your business, estimated order quantity, and any specific requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center space-x-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Sending...</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <Send size={16} />
                    <span>Request Pricing</span>
                  </span>
                )}
              </button>
            </form>
          </div>

          {/* Additional Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-light text-premium-text mb-3">
                Wholesale Information
              </h2>
              <p className="text-premium-text-secondary leading-relaxed font-light text-sm">
                We are a leading wholesale supplier of premium kids cotton clothing in India.
                We work with retail shops, resellers, and bulk buyers across the country.
              </p>
            </div>

            {/* Wholesale Benefits */}
            <div className="bg-premium-cream rounded-sm p-6">
              <h3 className="text-lg font-semibold text-premium-text mb-4">Why Partner With Us?</h3>
              <ul className="space-y-3">
                {[
                  'Competitive wholesale pricing',
                  'Low MOQ starting at 50 pcs',
                  'Pan-India delivery',
                  'Consistent quality & supply',
                  '100% organic cotton',
                  'Flexible payment terms'
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3 text-sm text-premium-text-secondary">
                    <span className="w-1.5 h-1.5 bg-premium-gold rounded-full mt-2 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Detailed Contact Cards */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="group bg-white rounded-sm p-5"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-premium-gold/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-premium-gold transition-colors">
                    <Phone className="text-premium-gold group-hover:text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="font-medium text-premium-text mb-1 text-sm">Phone</h3>
                    <a href="tel:+919876543210" className="text-premium-text-secondary hover:text-premium-gold transition-colors text-sm">
                      +91 98765 43210
                    </a>
                    <p className="text-xs text-premium-text-light mt-1">Call us for immediate assistance</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="group bg-white rounded-sm p-5"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-premium-gold/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-premium-gold transition-colors">
                    <Mail className="text-premium-gold group-hover:text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="font-medium text-premium-text mb-1 text-sm">Email</h3>
                    <a href="mailto:wholesale@cottoncloths.com" className="text-premium-text-secondary hover:text-premium-gold transition-colors text-sm">
                      wholesale@cottoncloths.com
                    </a>
                    <p className="text-xs text-premium-text-light mt-1">For wholesale partnership inquiries</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="group bg-white rounded-sm p-5"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-premium-gold/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-premium-gold transition-colors">
                    <Clock className="text-premium-gold group-hover:text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="font-medium text-premium-text mb-1 text-sm">Business Hours</h3>
                    <p className="text-premium-text-secondary text-sm">
                      Monday - Saturday: 10 AM - 7 PM
                    </p>
                    <p className="text-xs text-premium-text-light mt-1">Sunday: Closed</p>
                  </div>
                </div>
              </motion.div>
            </div>


          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <div className="bg-white rounded-sm overflow-hidden">
            <div className="h-64 md:h-80 bg-premium-bg-alt flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-premium-gold mx-auto mb-4" />
                <p className="text-premium-text font-medium text-lg md:text-xl">Fortune Art Gallery, Erandavana, Pune</p>
                <p className="text-premium-text-secondary text-sm mt-2 font-light">Maharashtra 411004 | Retail store only</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
