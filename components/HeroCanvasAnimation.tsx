'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';

const TOTAL_FRAMES = 240;
const FRAME_PATH = '/frames';

export default function HeroCanvasAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);
    const [mounted, setMounted] = useState(false);

    // Scroll progress tracking
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start']
    });

    // Smooth spring animation for a "floating" feel
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 60,
        damping: 25,
        restDelta: 0.0001
    });

    // Anti-gravity effect based on scroll velocity
    const scrollVelocity = useVelocity(scrollYProgress);
    const yOffset = useTransform(
        scrollVelocity,
        [-1, 0, 1],
        [40, 0, -40]
    );

    // Map scroll to frame index
    const frameIndex = useTransform(
        smoothProgress,
        [0, 1],
        [0, TOTAL_FRAMES - 1]
    );

    useEffect(() => {
        setMounted(true);
    }, []);


    // Preload all frames
    useEffect(() => {
        let isMounted = true;
        const loadImages = async () => {
            const imagePromises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
                return new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.src = `${FRAME_PATH}/frame_${i}.jpg`;
                    img.onload = () => {
                        if (isMounted) setLoadProgress((prev) => prev + (100 / TOTAL_FRAMES));
                        resolve(img);
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame_${i}.jpg`);
                        reject();
                    };
                });
            });

            try {
                const loadedImages = await Promise.all(imagePromises);
                if (isMounted) {
                    setImages(loadedImages);
                    setImagesLoaded(true);
                }
            } catch (error) {
                console.error("Error loading images:", error);
            }
        };

        loadImages();
        return () => { isMounted = false; };
    }, []);

    // Canvas rendering
    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { alpha: false }); // Performance optimization
        if (!ctx) return;

        const updateCanvasSize = () => {
            canvas.width = window.innerWidth * window.devicePixelRatio;
            canvas.height = window.innerHeight * window.devicePixelRatio;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
        };

        const renderFrame = () => {
            const currentFrame = Math.round(frameIndex.get());
            const img = images[Math.max(0, Math.min(currentFrame, TOTAL_FRAMES - 1))];

            if (img) {
                const canvasPixelRatio = window.devicePixelRatio;
                const targetW = canvas.width;
                const targetH = canvas.height;

                // Calculate scaling (cover fit)
                const scale = Math.max(
                    targetW / img.width,
                    targetH / img.height
                );

                const drawW = img.width * scale;
                const drawH = img.height * scale;
                const x = (targetW - drawW) / 2;
                const y = (targetH - drawH) / 2;

                ctx.drawImage(img, x, y, drawW, drawH);
            }
        };

        updateCanvasSize();
        const unsubscribe = frameIndex.on('change', renderFrame);
        renderFrame(); // Initial render

        const handleResize = () => {
            updateCanvasSize();
            renderFrame();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            unsubscribe();
            window.removeEventListener('resize', handleResize);
        };
    }, [imagesLoaded, images, frameIndex]);

    // Text overlay animations
    const section1Opacity = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
    const section2Opacity = useTransform(smoothProgress, [0.3, 0.35, 0.5, 0.55], [0, 1, 1, 0]);
    const section3Opacity = useTransform(smoothProgress, [0.6, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
    const section4Opacity = useTransform(smoothProgress, [0.9, 0.92, 0.98, 1], [0, 1, 1, 0]);
    const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

    return (
        <div ref={containerRef} className="relative h-[800vh]" suppressHydrationWarning>
            {/* Loading Overlay */}
            {!imagesLoaded && (
                <div className="fixed inset-0 bg-[#1A0F0A] flex flex-col items-center justify-center z-[100]">
                    <div className="w-64 h-2 bg-amber-900/30 rounded-full overflow-hidden mb-4">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#D4A574] to-[#4F9C8F]"
                            style={{ width: `${loadProgress}%` }}
                        />
                    </div>
                    <p className="text-amber-100/70 text-lg font-inter">
                        Loading Experience... {Math.round(loadProgress)}%
                    </p>
                </div>
            )}

            {/* Main Sticky Experience */}
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#1A0F0A]">
                <motion.div
                    style={{ y: yOffset }}
                    className="w-full h-full scale-105" // Slight scale to prevent edges showing during movement
                >
                    <canvas
                        ref={canvasRef}
                        className="w-full h-full block"
                    />
                </motion.div>

                {/* Text Overlays */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        style={{ opacity: section1Opacity }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                    >
                        <h1 className="text-7xl md:text-9xl font-playfair font-bold text-amber-50 mb-4 tracking-tight drop-shadow-2xl">
                            Experience Coffee
                        </h1>
                        <p className="text-xl md:text-2xl text-amber-100/80 font-inter">
                            Where every sip defies gravity
                        </p>
                    </motion.div>

                    <motion.div
                        style={{ opacity: section2Opacity }}
                        className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-24 max-w-4xl"
                    >
                        <h2 className="text-5xl md:text-7xl font-playfair font-semibold text-amber-50 mb-3 drop-shadow-xl">
                            Crafted to Perfection
                        </h2>
                        <p className="text-lg md:text-xl text-amber-100/70 font-inter">
                            From bean to cup, excellence floats in every drop
                        </p>
                    </motion.div>

                    <motion.div
                        style={{ opacity: section3Opacity }}
                        className="absolute inset-0 flex flex-col items-end justify-center px-8 md:px-24 text-right"
                    >
                        <div className="max-w-2xl">
                            <h2 className="text-5xl md:text-7xl font-playfair font-semibold text-amber-50 mb-3 drop-shadow-xl">
                                Anti-Gravity Flavor
                            </h2>
                            <p className="text-lg md:text-xl text-amber-100/70 font-inter">
                                Defying expectations, elevating taste beyond limits
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ opacity: section4Opacity }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                    >
                        <h2 className="text-6xl md:text-8xl font-playfair font-bold text-amber-50 mb-6 drop-shadow-2xl">
                            Discover Your Blend
                        </h2>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-[#4F9C8F] to-[#3D8B7F] text-white rounded-full text-lg font-semibold shadow-2xl pointer-events-auto transition-shadow hover:shadow-[#4F9C8F]/40"
                            onClick={() => {
                                const showcase = document.getElementById('product-showcase');
                                showcase?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Explore Collection ↓
                        </motion.button>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: scrollIndicatorOpacity }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <p className="text-amber-100/60 text-sm font-inter tracking-wider uppercase">
                        Scroll to Explore
                    </p>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-6 h-10 border-2 border-amber-100/40 rounded-full flex items-start justify-center p-2"
                    >
                        <div className="w-1 h-3 bg-amber-100/60 rounded-full" />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
