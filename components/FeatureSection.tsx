'use client';

import { motion } from 'framer-motion';
import { features } from '@/data/products';

export default function FeatureSection() {
    const cupImage = "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=800";

    return (
        <section className="py-40 px-4 md:px-8 relative overflow-hidden bg-[#1A0F0A]">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0F0A] via-[#2D1810] to-[#1A0F0A] opacity-50" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                    {/* Left Features */}
                    <div className="space-y-8 order-2 lg:order-1">
                        {features.filter(f => f.position === 'left').map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                                className="bg-[#3D2820]/60 backdrop-blur-md p-8 rounded-2xl border border-[#5A4034]/50 hover:border-[#4F9C8F]/50 transition-colors group"
                            >
                                <h3 className="text-2xl font-playfair font-semibold text-[#F5E6D3] mb-3 group-hover:text-white transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-[#C9B8A0] font-inter leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Center: Coffee Cup Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex items-center justify-center order-1 lg:order-2"
                    >
                        <div className="relative">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                                className="absolute inset-0 bg-gradient-to-r from-[#4F9C8F]/20 to-[#D4A574]/20 rounded-full blur-3xl"
                            />
                            <img
                                src={cupImage}
                                alt="Premium Coffee Cup"
                                className="relative z-10 w-80 h-80 object-cover rounded-full drop-shadow-2xl border-4 border-[#5A4034]/30"
                            />
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -top-10 -right-10 text-4xl text-[#D4A574] opacity-50"
                            >
                                ✦
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Right Features */}
                    <div className="space-y-8 order-3">
                        {features.filter(f => f.position === 'right').map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.2 }}
                                className="bg-[#3D2820]/60 backdrop-blur-md p-8 rounded-2xl border border-[#5A4034]/50 hover:border-[#4F9C8F]/50 transition-colors group"
                            >
                                <h3 className="text-2xl font-playfair font-semibold text-[#F5E6D3] mb-3 group-hover:text-white transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-[#C9B8A0] font-inter leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
