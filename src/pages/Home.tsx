import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Truck, Award, Store, ShoppingBag, TruckIcon, Shield } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  const whyChooseUs = [
    {
      icon: Truck,
      title: 'Wholesale Pricing',
      description: 'Competitive bulk pricing that maximizes your profit margins'
    },
    {
      icon: ShoppingBag,
      title: 'Large Variety',
      description: 'Extensive collection of 100+ styles across all categories'
    },
    {
      icon: Shield,
      title: 'Quality Cotton',
      description: '100% organic cotton with international quality standards'
    },
    {
      icon: Award,
      title: 'Reliable Supply',
      description: 'Consistent inventory and on-time delivery guaranteed'
    }
  ];

  const whoWeServe = [
    {
      icon: Store,
      title: 'Retail Shop Owners',
      description: 'Perfect for boutiques and children\'s stores looking for quality inventory'
    },
    {
      icon: ShoppingBag,
      title: 'Resellers',
      description: 'Ideal for online sellers and marketplace vendors'
    },
    {
      icon: TruckIcon,
      title: 'Bulk Buyers',
      description: 'Suitable for corporate gifting, schools, and large events'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Wholesale Focus */}
      <section className="relative h-[70vh] min-h-[500px] md:h-[85vh] md:min-h-[600px] max-h-[900px] overflow-hidden">
        {/* Full-width Banner Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=1920&h=1080&fit=crop"
            alt="Kids fashion model wearing cotton clothes"
            className="w-full h-full object-cover"
          />
          {/* Strong Dark Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-transparent"></div>
        </div>

        {/* Hero Content - Left Aligned */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Wholesale Badge */}
            <div className="inline-flex items-center space-x-3 text-premium-gold mb-6">
              <span className="w-10 h-px bg-premium-gold"></span>
              <span className="text-xs md:text-sm font-medium uppercase tracking-[0.3em]">
                Wholesale Supplier
              </span>
            </div>

            {/* Main Heading - Larger & More Elegant */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-white mb-6 md:mb-8 leading-tight tracking-wide">
              Wholesale Kids
              <br />
              <span className="text-premium-gold font-medium">Cotton Clothing</span>
            </h1>

            {/* Subtext - Clean & Simple */}
            <p className="text-lg md:text-2xl lg:text-3xl text-white mb-8 md:mb-12 leading-relaxed font-light max-w-xl tracking-wide">
              Bulk Orders at Best Prices. Quality cotton fabrics for your business.
            </p>

            {/* CTA Buttons - Refined */}
            <div className="flex flex-col sm:flex-row gap-5">
              <a
                href="https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20wholesale%20bulk%20orders%20for%20kids%20cotton%20clothing.%20Please%20share%20your%20catalog%2C%20MOQ%20details%2C%20and%20wholesale%20price%20list."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 md:px-10 md:py-5 btn-primary"
              >
                <span>Request Pricing</span>
                <ArrowRight size={18} className="ml-2.5" />
              </a>
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 md:px-10 md:py-5 btn-outline-white"
              >
                <span>View Products</span>
              </Link>
            </div>

            {/* Wholesale Badges */}
            <div className="flex flex-wrap gap-6 mt-10 text-white/85 text-xs md:text-sm font-light tracking-wide">
              <span className="flex items-center space-x-2">
                <CheckCircle size={18} />
                <span>MOQ as low as 50 pcs</span>
              </span>
              <span className="flex items-center space-x-2">
                <CheckCircle size={18} />
                <span>Bulk Discounts</span>
              </span>
              <span className="flex items-center space-x-2">
                <CheckCircle size={18} />
                <span>Pan-India Delivery</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products - Wholesale Collection */}
      <section className="py-24 bg-premium-cream">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-premium-text mb-2 tracking-wide">
                Our Wholesale Collection
              </h2>
              <p className="text-premium-text-secondary font-light">
                Browse our catalog. Contact for pricing and MOQ details.
              </p>
            </div>
            <Link
              to="/products"
              className="mt-4 md:mt-0 inline-flex items-center px-6 py-3 btn-primary"
            >
              <span>Explore Catalog</span>
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ProductCard product={product} index={index} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Wholesale Benefits */}
      <section className="py-24 bg-premium-cream">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-premium-text mb-4 tracking-wide">
              Why Choose Us
            </h2>
            <p className="text-premium-text-secondary font-light max-w-2xl mx-auto text-center">
              Your trusted partner for wholesale kids cotton clothing in India
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 md:p-8 rounded-sm hover:shadow-sm transition-shadow"
              >
                <div className="w-12 h-12 bg-premium-gold/10 rounded-full flex items-center justify-center mb-4">
                  <item.icon className="text-premium-gold" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-premium-text mb-2">{item.title}</h3>
                <p className="text-sm text-premium-text-secondary font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve - B2B Focus */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-premium-text mb-4 tracking-wide">
              Who We Serve
            </h2>
            <p className="text-premium-text-secondary font-light max-w-2xl mx-auto">
              Supporting businesses of all sizes with premium kids clothing
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {whoWeServe.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 md:p-8"
              >
                <div className="w-16 h-16 bg-premium-bg-alt rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-premium-gold" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-premium-text mb-3">{item.title}</h3>
                <p className="text-sm text-premium-text-secondary font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Our Store - Centered Premium Section */}
      <section className="py-24 bg-premium-cream">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center space-x-2 text-premium-gold mb-3">
              <span className="w-6 h-px bg-premium-gold"></span>
              <span className="text-xs font-medium uppercase tracking-[0.2em]">
                Visit Us
              </span>
              <span className="w-6 h-px bg-premium-gold"></span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-medium text-premium-text mb-4 tracking-wide">
              Our Physical Store
            </h2>
            <p className="text-base md:text-lg text-premium-text-secondary font-light max-w-2xl mx-auto leading-relaxed">
              Retail purchases available only at our physical store in Pune
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white border border-premium-beige/30 rounded-sm p-6 md:p-8 shadow-sm"
          >
            <div className="relative">
              {/* Store Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-premium-gold/10 rounded-full flex items-center justify-center">
                  <Store size={32} className="text-premium-gold" />
                </div>
              </div>

              {/* Address Section */}
              <div className="text-center mb-6">
                <h3 className="text-lg md:text-xl font-serif font-medium text-premium-text mb-3">
                  Fortune Art Gallery
                </h3>
                <p className="text-sm md:text-base text-premium-text-secondary font-light leading-relaxed">
                  Erandavana, Pune<br />
                  Maharashtra 411004
                </p>
              </div>

              {/* Divider */}
              <div className="flex items-center justify-center mb-6">
                <div className="w-12 h-px bg-premium-gold/30"></div>
                <span className="mx-3 text-premium-gold text-xs uppercase tracking-wider">Business Hours</span>
                <div className="w-12 h-px bg-premium-gold/30"></div>
              </div>

              {/* Hours */}
              <div className="text-center mb-8">
                <p className="text-sm md:text-base text-premium-text font-light mb-1.5">
                  Monday - Saturday: 10 AM - 7 PM
                </p>
                <p className="text-sm md:text-base text-premium-text-secondary font-light">
                  Sunday: Closed
                </p>
              </div>

              {/* Note */}
              <div className="bg-premium-gold/5 border-l-4 border-premium-gold rounded-r-lg p-4 text-center">
                <p className="text-xs md:text-sm text-premium-text-secondary font-light">
                  <strong className="text-premium-gold font-medium">Note:</strong> Retail purchases are available only at our physical store. All online inquiries are for wholesale bulk orders only.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Wholesale Inquiry */}
      <section className="py-24 bg-premium-text text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4 tracking-wide text-white">
              Ready to Order Wholesale?
            </h2>
            <p className="text-white/80 font-light max-w-2xl mx-auto mb-8 leading-relaxed text-center">
              Contact us today to get wholesale pricing, MOQ details, and start your bulk order. We serve retailers and resellers across India.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 md:px-10 md:py-5 btn-primary"
            >
              <span>Request Pricing</span>
              <ArrowRight size={18} className="ml-2.5" />
            </a>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
