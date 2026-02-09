'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { coffeeProducts } from '@/data/products';

export default function ProductShowcase() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const bannerImage = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200";
    const beanImage = "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=100";

    return (
        <section id="product-showcase" className="py-40 px-4 md:px-8 relative bg-[#1A0F0A]" suppressHydrationWarning>


            {/* Coffee Splash Banner */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative h-80 mb-20 rounded-[2rem] overflow-hidden max-w-7xl mx-auto shadow-2xl"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[#3D2418] via-transparent to-[#3D2418] z-10" />
                <img
                    src={bannerImage}
                    alt="Coffee Splash"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-4">
                    <motion.h2
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-4xl md:text-6xl font-playfair font-bold text-white mb-4 drop-shadow-lg"
                    >
                        Taste the Magic
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="h-1 w-24 bg-[#4F9C8F] rounded-full mt-2"
                    />
                </div>

                {/* Floating Coffee Beans Decoration */}
                {mounted && [...Array(12)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: 0 }}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, Math.random() * 60 - 30, 0],
                            rotate: [0, 360]
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 4 + Math.random() * 3,
                            delay: i * 0.2
                        }}
                        className="absolute w-8 h-8 opacity-40 z-10"
                        style={{
                            left: `${5 + i * 8}%`,
                            top: `${10 + Math.random() * 70}%`
                        }}
                    >
                        <img src={beanImage} alt="Coffee Bean" className="w-full h-full object-contain filter brightness-110" />
                    </motion.div>
                ))}

            </motion.div>

            {/* Product Grid */}
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-6xl md:text-8xl font-playfair font-bold text-[#F5E6D3] mb-6">
                        Our Signature <span className="text-[#4F9C8F]">Blends</span>
                    </h2>
                    <p className="text-xl text-[#C9B8A0] font-inter max-w-2xl mx-auto">
                        Meticulously sourced, expertly roasted, and brewed to defy your expectations.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {coffeeProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
