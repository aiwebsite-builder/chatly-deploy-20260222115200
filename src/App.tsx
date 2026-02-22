import { useState } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Leaf, Award, Recycle } from 'lucide-react'; // Example icons

export default function App() {
  const [page, setPage] = useState('home'); // For potential multi-page navigation, currently only 'home'

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-warm-beige text-gray-800 antialiased">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-6 bg-white shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-2xl font-bold text-brand-brown">
            <Coffee size={32} />
            Roastworks
          </div>
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => setPage('home')} className="text-gray-600 hover:text-brand-brown transition-colors">Home</button>
            <button onClick={() => setPage('shop')} className="text-gray-600 hover:text-brand-brown transition-colors">Shop</button>
            <button onClick={() => setPage('about')} className="text-gray-600 hover:text-brand-brown transition-colors">About</button>
            <button onClick={() => setPage('contact')} className="text-gray-600 hover:text-brand-brown transition-colors">Contact</button>
          </nav>
          <button className="btn-primary px-5 py-2 text-base md:text-lg">Shop Now</button>
        </div>
      </motion.header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-36 bg-white">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={sectionVariants}
              className="text-center md:text-left"
            >
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-brand-brown leading-tight">
                Experience the Art of Coffee.
              </h1>
              <p className="mt-6 text-xl md:text-2xl text-gray-600 max-w-lg mx-auto md:mx-0">
                Carefully sourced, expertly roasted, ethically brewed – a cup above the rest.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="btn-primary">Explore Our Coffees</button>
                <button className="btn-secondary">Learn More</button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
              className="relative w-full h-80 md:h-[500px] flex items-center justify-center"
            >
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
                alt="Freshly brewed coffee"
                className="object-cover w-full h-full rounded-2xl shadow-xl border border-gray-100 transform rotate-3 scale-105"
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/0 rounded-2xl"></div>
            </motion.div>
          </div>
          {/* Background element for visual interest */}
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-brown/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        </section>

        {/* Credibility / Social Proof */}
        <section className="py-16 md:py-20 bg-warm-beige">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={sectionVariants}
            className="max-w-5xl mx-auto px-6 text-center"
          >
            <p className="text-xl md:text-2xl font-semibold text-gray-700">
              "Every sip is a journey. Roastworks has truly perfected the craft."
            </p>
            <p className="mt-4 text-lg text-gray-500">- A Happy Customer</p>
          </motion.div>
        </section>

        {/* Feature Grid */}
        <section className="py-20 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={sectionVariants}
              className="text-4xl md:text-5xl font-bold text-center text-brand-brown mb-16"
            >
              Our Commitment to Excellence
            </motion.h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              <motion.div variants={itemVariants} className="bg-warm-beige p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                <Leaf size={48} className="text-brand-brown mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Ethically Sourced</h3>
                <p className="text-gray-600">
                  We partner with farmers who share our values, ensuring fair wages and sustainable practices.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-warm-beige p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                <Coffee size={48} className="text-brand-brown mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Artisan Roasting</h3>
                <p className="text-gray-600">
                  Small-batch roasting brings out the unique flavors and aromas of each bean.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-warm-beige p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                <Award size={48} className="text-brand-brown mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Premium Quality</h3>
                <p className="text-gray-600">
                  From cultivation to cup, we maintain strict quality control for an exceptional experience.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-warm-beige p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
                <Recycle size={48} className="text-brand-brown mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Sustainable Future</h3>
                <p className="text-gray-600">
                  Committed to eco-friendly packaging and minimizing our environmental footprint.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Product Showcase */}
        <section className="py-20 md:py-28 bg-warm-beige">
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={sectionVariants}
              className="text-4xl md:text-5xl font-bold text-center text-brand-brown mb-16"
            >
              Our Signature Roasts
            </motion.h2>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <motion.div variants={itemVariants} className="relative group bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row items-center gap-6">
                <img
                  src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=300&h=300&q=80"
                  alt="Classic Blend Coffee"
                  className="w-48 h-48 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="text-center md:text-left">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Classic Blend</h3>
                  <p className="text-lg text-gray-600 mb-4">
                    A timeless favorite with rich notes of chocolate and nuts. Perfect for everyday enjoyment.
                  </p>
                  <button className="btn-secondary px-6 py-3 text-base">View Details</button>
                </div>
              </motion.div>
              <motion.div variants={itemVariants} className="relative group bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row items-center gap-6">
                <img
                  src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=300&h=300&q=80"
                  alt="Espresso Roast Coffee"
                  className="w-48 h-48 object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="text-center md:text-left">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Espresso Roast</h3>
                  <p className="text-lg text-gray-600 mb-4">
                    Bold and intense, designed for the perfect espresso shot with a creamy crema.
                  </p>
                  <button className="btn-secondary px-6 py-3 text-base">View Details</button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-brand-brown text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={sectionVariants}
              className="text-4xl md:text-5xl font-bold leading-tight mb-8"
            >
              Ready for Your Next Great Cup?
            </motion.h2>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{ ...sectionVariants, transition: { ...sectionVariants.visible.transition, delay: 0.2 } }}
              className="text-xl text-gray-200 mb-10"
            >
              Explore our selection of premium coffees and discover your new favorite roast.
            </motion.p>
            <motion.button
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{ ...sectionVariants, transition: { ...sectionVariants.visible.transition, delay: 0.4 } }}
              className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-brand-brown bg-white rounded-xl shadow-lg transition-all duration-300 ease-out hover:bg-gray-100 hover:shadow-xl hover:-translate-y-1"
            >
              Shop All Coffees
            </motion.button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div className="col-span-full md:col-span-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-2xl font-bold text-brand-brown mb-4">
              <Coffee size={28} />
              Roastworks
            </div>
            <p className="text-gray-600 text-sm">
              Crafting exceptional coffee experiences since 2023.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li><button onClick={() => setPage('home')} className="hover:text-brand-brown transition-colors">Home</button></li>
              <li><button onClick={() => setPage('shop')} className="hover:text-brand-brown transition-colors">Shop</button></li>
              <li><button onClick={() => setPage('about')} className="hover:text-brand-brown transition-colors">About Us</button></li>
              <li><button onClick={() => setPage('contact')} className="hover:text-brand-brown transition-colors">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-brown transition-colors">Privacy Policy</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-brown transition-colors">Terms of Service</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-brown transition-colors">Refund Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-brown transition-colors">Facebook</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-brown transition-colors">Instagram</a></li>
              <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-brand-brown transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Roastworks. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
