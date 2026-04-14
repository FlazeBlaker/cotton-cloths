import { Link } from 'react-router-dom';
import { Leaf, Heart, Award, Users, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const certifications = [
    'GOTS Certified Organic',
    'Azo-Free Dyes',
    'Hypoallergenic',
    'Ethically Produced'
  ];

  const values = [
    {
      icon: Leaf,
      title: '100% Organic',
      desc: 'Only certified organic cotton, free from harmful pesticides and chemicals.'
    },
    {
      icon: Heart,
      title: 'Skin-Safe',
      desc: 'Non-toxic, azo-free dyes that are gentle on even the most sensitive skin.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      desc: 'Meticulous attention to detail ensures durability and lasting comfort.'
    },
    {
      icon: Users,
      title: 'Ethically Made',
      desc: 'Fair wages and safe working conditions for all our artisans.'
    }
  ];

  const process = [
    { step: '01', title: 'Design', desc: 'Creative designs for comfort' },
    { step: '02', title: 'Material', desc: '100% organic cotton' },
    { step: '03', title: 'Craft', desc: 'Handmade with care' },
    { step: '04', title: 'Quality', desc: 'Rigorous checks' },
    { step: '05', title: 'Deliver', desc: 'To your doorstep' }
  ];

  return (
    <div className="min-h-screen bg-premium-white">
      {/* Hero Section - Clean & Elegant */}
      <section className="relative bg-premium-cream py-24 overflow-hidden flex items-center">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-premium-gold/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-premium-beige/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-2 text-premium-gold mb-4">
            <span className="w-8 h-px bg-premium-gold"></span>
            <span className="text-sm font-medium uppercase tracking-[0.2em]">
              Our Story
            </span>
            <span className="w-8 h-px bg-premium-gold"></span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-serif font-light text-premium-text mb-6 tracking-wide">
            Crafted with Love Since 2015
          </h1>

          <p className="text-lg lg:text-xl text-premium-text-secondary max-w-3xl mx-auto leading-relaxed font-light">
            Premium organic cotton kidswear, designed with care for your little ones
            in the heart of Pune.
          </p>
        </div>
      </section>

      {/* Story Section - Elegant Layout */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 text-premium-gold mb-4">
                <span className="w-8 h-px bg-premium-gold"></span>
                <span className="text-sm font-medium uppercase tracking-[0.2em]">
                  Our Journey
                </span>
              </div>

              <h2 className="text-3xl lg:text-4xl font-serif font-light text-premium-text mb-8 leading-tight">
                Born from a Mother's Love for Perfect Children's Wear
              </h2>

              <div className="space-y-6 text-lg text-premium-text-secondary leading-relaxed font-light">
                <p>
                  Cotton Cloths began with a simple observation: finding soft, safe, and
                  stylish clothing for children was harder than it should be. Our founder,
                  a mother of two from Erandavana, Pune, decided to change that.
                </p>
                <p>
                  Starting from a small workshop in 2015, we've grown into a trusted
                  brand for parents who want the best for their little ones. Every stitch
                  we make is infused with the same care we'd want for our own children.
                </p>
                <p>
                  Today, we continue to handcraft each piece using only the finest
                  organic cotton, ensuring that your child experiences unmatched
                  comfort while you enjoy peace of mind.
                </p>
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-10 mt-12 pt-8 border-t border-premium-beige/50">
                <div className="text-center">
                  <div className="text-4xl font-serif font-medium text-premium-text mb-1">9+</div>
                  <div className="text-sm text-premium-text-light uppercase tracking-wider">Years</div>
                </div>
                <div className="w-px h-16 bg-premium-beige/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-serif font-medium text-premium-text mb-1">5000+</div>
                  <div className="text-sm text-premium-text-light uppercase tracking-wider">Happy Families</div>
                </div>
                <div className="w-px h-16 bg-premium-beige/30"></div>
                <div className="text-center">
                  <div className="text-4xl font-serif font-medium text-premium-text mb-1">100%</div>
                  <div className="text-sm text-premium-text-light uppercase tracking-wider">Organic</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&h=500&fit=crop"
                alt="Our workshop and craftsmanship"
                className="rounded-sm w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section - Clean Cards */}
      <section className="py-24 bg-premium-bg-alt">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 text-premium-gold mb-4">
              <span className="w-8 h-px bg-premium-gold"></span>
              <span className="text-sm font-medium uppercase tracking-[0.2em]">
                What We Stand For
              </span>
              <span className="w-8 h-px bg-premium-gold"></span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-serif font-light text-premium-text mb-4">
              Our Values
            </h2>
            <div className="divider-elegant"></div>
            <p className="text-premium-text-secondary max-w-2xl mx-auto text-lg font-light">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
              >
                <div className="group relative bg-white rounded-sm p-8 transition-all duration-300 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-premium-gold/5 to-transparent rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  <div className="relative">
                    <div className="w-14 h-14 bg-premium-gold/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-premium-gold group-hover:text-white transition-all duration-300">
                      <value.icon size={24} className="text-premium-gold group-hover:text-white" />
                    </div>

                    <h3 className="text-xl font-serif font-medium text-premium-text mb-3">
                      {value.title}
                    </h3>
                    <p className="text-premium-text-secondary leading-relaxed font-light text-sm">
                      {value.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Promise - Elegant */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-premium-bg-alt rounded-sm p-12 md:p-16 text-center">
            <div className="inline-flex items-center space-x-2 text-premium-gold mb-6">
              <Award size={24} className="text-premium-gold" />
              <span className="text-sm font-medium uppercase tracking-[0.2em]">
                Our Promise
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-serif font-light text-premium-text mb-6">
              Quality You Can Trust
            </h2>

            <p className="text-premium-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed text-lg font-light">
              Every Cotton Cloths garment undergoes rigorous quality checks.
              We stand behind our products with a satisfaction guarantee.
              If you're not completely happy, we'll make it right.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="inline-flex items-center px-5 py-2.5 bg-white border border-premium-beige rounded-full"
                >
                  <CheckCircle size={16} className="text-premium-gold mr-2" />
                  <span className="text-sm font-medium text-premium-text">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section - Refined */}
      <section className="py-24 bg-premium-bg-alt">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 text-premium-gold mb-4">
              <span className="w-8 h-px bg-premium-gold"></span>
              <span className="text-sm font-medium uppercase tracking-[0.2em]">
                Our Process
              </span>
              <span className="w-8 h-px bg-premium-gold"></span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-serif font-light text-premium-text mb-4">
              From Design to Delivery
            </h2>
            <p className="text-premium-text-secondary max-w-2xl mx-auto text-lg font-light">
              Every garment goes through our careful 5-step process
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                className="text-center group"
              >
                <div className="relative inline-flex items-center justify-center w-14 h-14 bg-premium-text text-white rounded-sm mb-4 group-hover:bg-premium-gold transition-all duration-300 shadow-sm group-hover:shadow-md">
                  <span className="text-sm font-medium">{item.step}</span>
                </div>
                <h3 className="text-lg font-serif font-medium text-premium-text mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-premium-text-secondary font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-light text-premium-text mb-6">
            Experience the Cotton Cloths Difference
          </h2>
          <p className="text-premium-text-secondary text-lg mb-10 font-light">
            Visit our store in Erandavana, Pune for a personalized shopping experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit Our Store
            </a>
            <Link
              to="/products"
              className="btn-secondary"
            >
              View Collection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
