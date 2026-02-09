'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';

export default function ContactPage() {
    const contactImage = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200";

    return (
        <main className="bg-[#1A0F0A] min-h-screen text-[#F5E6D3]">
            <Navbar />

            <section className="relative pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                {/* Left Side: Form */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[#4F9C8F] font-bold tracking-[0.4em] uppercase text-sm mb-6 inline-block">
                        Get in touch
                    </span>
                    <h1 className="text-6xl md:text-8xl font-playfair font-bold mb-10">
                        Let's <span className="italic text-[#D4A574]">Connect</span>
                    </h1>

                    <form className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="group">
                                <label className="block text-xs uppercase tracking-widest text-white/40 mb-3 group-focus-within:text-[#4F9C8F] transition-colors">Your Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-white/5 border-b border-white/10 py-4 px-2 outline-none focus:border-[#4F9C8F] transition-all text-lg font-inter"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="group">
                                <label className="block text-xs uppercase tracking-widest text-white/40 mb-3 group-focus-within:text-[#4F9C8F] transition-colors">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full bg-white/5 border-b border-white/10 py-4 px-2 outline-none focus:border-[#4F9C8F] transition-all text-lg font-inter"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="group">
                            <label className="block text-xs uppercase tracking-widest text-white/40 mb-3 group-focus-within:text-[#4F9C8F] transition-colors">Your Message</label>
                            <textarea
                                rows={4}
                                className="w-full bg-white/5 border-b border-white/10 py-4 px-2 outline-none focus:border-[#4F9C8F] transition-all text-lg font-inter resize-none"
                                placeholder="Tell us about your coffee preference..."
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-6 bg-[#4F9C8F] text-white font-bold text-lg rounded-xl shadow-2xl hover:bg-[#3D8B7F] transition-all"
                        >
                            Send Message
                        </motion.button>
                    </form>
                </motion.div>

                {/* Right Side: Info & Image */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-12"
                >
                    <div className="rounded-3xl overflow-hidden h-[500px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 group">
                        <img
                            src={contactImage}
                            alt="Artisan Office"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-10">
                        <div>
                            <h3 className="text-xl font-playfair font-bold mb-4">The Roastery</h3>
                            <p className="text-[#C9B8A0] font-inter leading-relaxed">
                                123 Brew Lane, <br />
                                Coffee District, CA 90210
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xl font-playfair font-bold mb-4">Follow Us</h3>
                            <div className="flex gap-6 text-[#C9B8A0]">
                                <a href="#" className="hover:text-[#4F9C8F] transition-colors">Instagram</a>
                                <a href="#" className="hover:text-[#4F9C8F] transition-colors">Twitter</a>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-gradient-to-r from-[#2D1810] to-[#1A0F0A] rounded-2xl border border-white/5">
                        <h3 className="text-xl font-playfair font-bold mb-2">Corporate Inquiries</h3>
                        <p className="text-[#C9B8A0] font-inter">hello@artisancoffee.com</p>
                    </div>
                </motion.div>
            </section>

            {/* Map or Decoration */}
            <section className="h-[40vh] bg-[#1A0F0A] relative flex items-center justify-center">
                <div className="text-white/5 text-[20vw] font-playfair font-bold select-none">ARTISAN</div>
            </section>
        </main>
    );
}
