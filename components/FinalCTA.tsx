'use client';

import { motion } from 'framer-motion';

export default function FinalCTA() {
    return (
        <section className="py-40 px-4 relative overflow-hidden bg-[#1A0F0A]">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0F0A] to-[#2D1810]" />

            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2],
                    rotate: [0, 90, 0]
                }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#4F9C8F]/10 rounded-full blur-[100px]"
            />

            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.3, 0.1],
                    rotate: [0, -90, 0]
                }}
                transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                className="absolute bottom-0 right-1/4 translate-x-1/2 w-[600px] h-[600px] bg-[#D4A574]/5 rounded-full blur-[120px]"
            />

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-8 inline-block"
                >
                    <span className="px-6 py-2 rounded-full border border-[#4F9C8F]/30 bg-[#4F9C8F]/10 text-[#4F9C8F] text-sm font-semibold uppercase tracking-[0.2em]">
                        Premium Experience
                    </span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-6xl md:text-8xl font-playfair font-bold text-[#F5E6D3] mb-8 leading-tight"
                >
                    Find Your Perfect <br className="hidden md:block" />
                    <span className="italic text-[#D4A574]">Daily Ritual</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl text-[#C9B8A0] mb-12 font-inter max-w-2xl mx-auto leading-relaxed"
                >
                    Join thousands of connoisseurs who have elevated their coffee experience to an art form.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(79, 156, 143, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-6 bg-[#4F9C8F] text-white rounded-full text-xl font-bold font-inter shadow-2xl transition-all duration-300"
                    >
                        Explore Full Menu
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(245, 230, 211, 0.05)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-6 border-2 border-[#5A4034] text-[#F5E6D3] rounded-full text-xl font-bold font-inter transition-all duration-300"
                    >
                        Visit Our Shop
                    </motion.button>
                </motion.div>

                {/* Decorative Sparkle */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ repeat: Infinity, duration: 6 }}
                    className="mt-20 text-[#D4A574] text-5xl inline-block"
                >
                    ✦
                </motion.div>
            </div>
        </section>
    );
}
