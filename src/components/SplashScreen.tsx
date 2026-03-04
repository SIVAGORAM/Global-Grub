"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(false), 2400);
        // Prevent body scroll during splash
        if (isVisible) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            clearTimeout(timer);
            document.body.style.overflow = "";
        };
    }, [isVisible]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                    {/* Gold radial glow */}
                    <motion.div
                        className="absolute w-[400px] h-[400px] rounded-full bg-gold/10 blur-3xl"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    />

                    <div className="relative flex flex-col items-center">
                        {/* Logo line reveal */}
                        <motion.div
                            className="overflow-hidden"
                            initial={{ width: 0 }}
                            animate={{ width: "auto" }}
                            transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                        >
                            <motion.h1
                                className="font-heading text-5xl sm:text-6xl font-bold text-gold whitespace-nowrap"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                The Globe Grub
                            </motion.h1>
                        </motion.div>

                        {/* Tagline */}
                        <motion.p
                            className="text-[10px] uppercase tracking-[0.5em] text-warm-beige/50 mt-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 1.0 }}
                        >
                            Premium Buffet Restaurant
                        </motion.p>

                        {/* Gold line expanding */}
                        <motion.div
                            className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mt-6"
                            initial={{ width: 0 }}
                            animate={{ width: 200 }}
                            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
                        />

                        {/* Shimmer loading bar */}
                        <motion.div
                            className="mt-8 w-32 h-[2px] bg-gold/20 rounded-full overflow-hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.4 }}
                        >
                            <motion.div
                                className="h-full bg-gold rounded-full"
                                initial={{ x: "-100%" }}
                                animate={{ x: "100%" }}
                                transition={{
                                    duration: 0.8,
                                    delay: 1.4,
                                    ease: "easeInOut",
                                }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
