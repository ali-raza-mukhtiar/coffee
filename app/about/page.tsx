'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';

export default function AboutPage() {
    const aboutImages = [
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800", // Coffee shop interior
        "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=800", // Roasting beans
        "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=800"  // Barista pouring
    ];

    return (
        <main className="bg-[#1A0F0A] min-h-screen text-[#F5E6D3]">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={aboutImages[0]}
                        alt="Artisan Interior"
                        className="w-full h-full object-cover opacity-30 grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1A0F0A]" />
                </div>

                <div className="relative z-10 text-center px-4">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[#4F9C8F] font-bold tracking-[0.4em] uppercase text-sm mb-6 inline-block"
                    >
                        Since 1994
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-7xl md:text-9xl font-playfair font-bold mb-8 leading-tight"
                    >
                        Our <span className="italic text-[#D4A574]">Legacy</span>
                    </motion.h1>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-8">
                            Crafting more than <br /> just <span className="text-[#4F9C8F]">Coffee</span>.
                        </h2>
                        <p className="text-xl text-[#C9B8A0] leading-relaxed mb-8 font-inter">
                            Every bean tells a story. At Artisan, we believe that coffee is a bridge between nature and craft. We spend months traveling to remote harvests, building direct relationships with farmers who share our obsessive eye for detail.
                        </p>
                        <p className="text-lg text-[#C9B8A0]/70 leading-relaxed font-inter">
                            Our roasters use a blend of ancient intuition and modern thermodynamics to unlock the specific chemistry hidden within each harvest. It’s a process of listening to the bean—the crackle, the aroma, the precise second of caramelization.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        <motion.img
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            src={aboutImages[1]}
                            className="rounded-2xl w-full h-[400px] object-cover mt-12 shadow-2xl"
                            alt="Roasting"
                        />
                        <motion.img
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            src={aboutImages[2]}
                            className="rounded-2xl w-full h-[400px] object-cover shadow-2xl"
                            alt="Pouring"
                        />
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-32 bg-[#2D1810]/30 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
                    {[
                        { title: "Direct Trade", desc: "We pay 50% above fair trade prices to ensure agricultural sustainability." },
                        { title: "Micro-Batch", desc: "We never roast more than 15kg at a time for literal perfection in every bag." },
                        { title: "Eco Conscious", desc: "100% compostable packaging and zero-waste roasting facility." }
                    ].map((value, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <h3 className="text-3xl font-playfair font-bold mb-4">{value.title}</h3>
                            <p className="text-[#C9B8A0] font-inter leading-relaxed">{value.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 text-center border-t border-white/5">
                <p className="text-white/30 text-xs tracking-widest uppercase font-inter">
                    &copy; {new Date().getFullYear()} Artisan Coffee Brand
                </p>
            </footer>
        </main>
    );
}
