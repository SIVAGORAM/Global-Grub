"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, RESTAURANT_NAME } from "@/lib/constants";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Scroll progress
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    useEffect(() => {
        setIsMobileOpen(false);
    }, [pathname]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "bg-background/95 backdrop-blur-md shadow-[0_2px_20px_rgba(201,168,76,0.08)] border-b border-gold/10"
                : "bg-transparent"
                }`}
        >
            {/* Scroll Progress Bar */}
            <motion.div
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold via-gold-light to-gold origin-left z-50"
                style={{ scaleX }}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex flex-col group">
                        <span className="text-2xl font-heading font-bold text-gold tracking-wide group-hover:text-gold-light transition-colors">
                            {RESTAURANT_NAME}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.35em] text-warm-beige/60 font-body">
                            Buffet Restaurant
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${pathname === link.href
                                    ? "text-gold"
                                    : "text-foreground/70 hover:text-gold"
                                    }`}
                            >
                                {link.label}
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-gold rounded-full"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* CTA + Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <Link
                            href="/reservations"
                            className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 bg-gold text-background text-sm font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]"
                        >
                            <Phone className="w-3.5 h-3.5" />
                            Reserve Table
                        </Link>

                        <button
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            className="lg:hidden p-2 text-foreground/80 hover:text-gold transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="lg:hidden bg-background/98 backdrop-blur-xl border-t border-gold/10 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-1">
                            {NAV_LINKS.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <Link
                                        href={link.href}
                                        className={`block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${pathname === link.href
                                            ? "text-gold bg-gold/10"
                                            : "text-foreground/70 hover:text-gold hover:bg-gold/5"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: NAV_LINKS.length * 0.05 }}
                                className="pt-3"
                            >
                                <Link
                                    href="/reservations"
                                    className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gold text-background text-sm font-semibold rounded-full hover:bg-gold-light transition-colors"
                                >
                                    <Phone className="w-4 h-4" />
                                    Reserve Table
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
