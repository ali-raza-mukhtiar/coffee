'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Showcase', href: '/showcase' },
    { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileMenuOpen]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'py-4 bg-[#1A0F0A]/80 backdrop-blur-lg border-b border-white/10' : 'py-8 bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="group flex items-center gap-3">
                    <motion.div
                        whileHover={{ rotate: 15 }}
                        className="w-10 h-10 bg-gradient-to-br from-[#4F9C8F] to-[#3D8B7F] rounded-xl flex items-center justify-center shadow-lg"
                    >
                        <span className="text-white font-bold text-xl italic">C</span>
                    </motion.div>
                    <span className="text-2xl font-playfair font-bold text-white tracking-widest uppercase group-hover:text-[#4F9C8F] transition-colors">
                        Artisan
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-sm font-medium tracking-widest uppercase transition-all hover:text-[#4F9C8F] relative group ${pathname === link.href ? 'text-[#4F9C8F]' : 'text-white/70'
                                }`}
                        >
                            {link.name}
                            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-[#4F9C8F] transition-all duration-300 group-hover:w-full ${pathname === link.href ? 'w-full' : ''
                                }`} />
                        </Link>
                    ))}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-2.5 bg-white/5 border border-white/20 text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-all"
                    >
                        Book Table
                    </motion.button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white p-2 flex flex-col gap-1.5 items-end group"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <div className="w-6 h-0.5 bg-current transition-all group-hover:w-4" />
                    <div className="w-5 h-0.5 bg-current transition-all" />
                    <div className="w-6 h-0.5 bg-current transition-all group-hover:w-5" />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-[#1A0F0A] z-[99] flex flex-col items-center justify-center md:hidden w-full h-[100dvh]"
                    >
                        <button
                            className="absolute top-10 right-10 text-white text-4xl p-2 hover:rotate-90 transition-transform"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            ✕
                        </button>

                        <div className="flex flex-col items-center gap-12">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="text-5xl font-playfair font-bold text-white hover:text-[#4F9C8F] transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
