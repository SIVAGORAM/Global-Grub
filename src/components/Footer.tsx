"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import {
    RESTAURANT_NAME,
    RESTAURANT_PHONE,
    RESTAURANT_ADDRESS,
    RESTAURANT_HOURS,
    NAV_LINKS,
    RESERVATION_PLATFORMS,
} from "@/lib/constants";

export default function Footer() {
    return (
        <footer className="relative bg-background border-t border-gold/10">
            {/* Gold gradient line at top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block">
                            <h3 className="text-2xl font-heading font-bold text-gold">
                                {RESTAURANT_NAME}
                            </h3>
                            <p className="text-[10px] uppercase tracking-[0.35em] text-warm-beige/60 mt-0.5">
                                Buffet Restaurant
                            </p>
                        </Link>
                        <p className="mt-4 text-sm text-foreground/50 leading-relaxed">
                            Experience a global gastronomical journey with our premium
                            multicuisine buffet featuring flavors from around the world.
                        </p>
                        {/* Social Icons */}
                        <div className="flex items-center gap-3 mt-6">
                            {["Instagram", "Facebook", "Twitter"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center text-gold/60 hover:bg-gold hover:text-background hover:border-gold transition-all duration-300"
                                    aria-label={social}
                                >
                                    <span className="text-xs font-semibold">
                                        {social.charAt(0)}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-widest text-gold mb-6">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-foreground/50 hover:text-gold transition-colors duration-300 flex items-center gap-1 group"
                                    >
                                        <span className="group-hover:translate-x-1 transition-transform duration-300">
                                            {link.label}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-widest text-gold mb-6">
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-gold/60 mt-1 flex-shrink-0" />
                                <span className="text-sm text-foreground/50 leading-relaxed">
                                    {RESTAURANT_ADDRESS}
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-gold/60 flex-shrink-0" />
                                <a
                                    href={`tel:${RESTAURANT_PHONE}`}
                                    className="text-sm text-foreground/50 hover:text-gold transition-colors"
                                >
                                    {RESTAURANT_PHONE}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Clock className="w-4 h-4 text-gold/60 flex-shrink-0" />
                                <span className="text-sm text-foreground/50">
                                    {RESTAURANT_HOURS}
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Reservations */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-widest text-gold mb-6">
                            Reserve a Table
                        </h4>
                        <div className="space-y-3">
                            {RESERVATION_PLATFORMS.map((platform) => (
                                <a
                                    key={platform.name}
                                    href={platform.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between px-4 py-3 rounded-lg border border-gold/10 bg-surface/50 hover:border-gold/30 hover:bg-surface transition-all duration-300 group"
                                >
                                    <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors">
                                        {platform.name}
                                    </span>
                                    <ArrowUpRight className="w-4 h-4 text-gold/40 group-hover:text-gold transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-16 pt-8 border-t border-card-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-foreground/30">
                        © {new Date().getFullYear()} {RESTAURANT_NAME}. All rights
                        reserved.
                    </p>
                    <p className="text-xs text-foreground/30">
                        Crafted with passion for culinary excellence
                    </p>
                </div>
            </div>
        </footer>
    );
}
