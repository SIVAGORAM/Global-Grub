"use client";

import React from "react";
import {
    MapPin,
    Phone,
    Clock,
    Mail,
    ArrowUpRight,
    Navigation,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import {
    RESTAURANT_PHONE,
    RESTAURANT_ADDRESS,
    RESTAURANT_HOURS,
    RESTAURANT_EMAIL,
    RESERVATION_PLATFORMS,
} from "@/lib/constants";

export default function ContactPage() {
    return (
        <>
            {/* Hero Banner */}
            <section className="relative pt-24 pb-8">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-gold/[0.02] to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
                    <FadeIn>
                        <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                            Contact
                        </span>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                            Get in <span className="text-gold">Touch</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="max-w-2xl mx-auto text-foreground/50 leading-relaxed">
                            We&apos;d love to hear from you. Reach out for reservations,
                            inquiries, or just to say hello.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            {
                                icon: Phone,
                                title: "Call Us",
                                info: RESTAURANT_PHONE,
                                subInfo: "Available during business hours",
                                action: `tel:${RESTAURANT_PHONE}`,
                            },
                            {
                                icon: Mail,
                                title: "Email Us",
                                info: RESTAURANT_EMAIL,
                                subInfo: "We reply within 24 hours",
                                action: `mailto:${RESTAURANT_EMAIL}`,
                            },
                            {
                                icon: Clock,
                                title: "Opening Hours",
                                info: RESTAURANT_HOURS,
                                subInfo: "Open daily",
                                action: null,
                            },
                            {
                                icon: MapPin,
                                title: "Visit Us",
                                info: "Jubilee Hills, Hyderabad",
                                subInfo: "Second Floor, Apurupa Towers",
                                action: "https://maps.google.com/?q=17.4225,78.4078",
                            },
                        ].map((item, i) => (
                            <StaggerItem key={i}>
                                <div className="group p-6 rounded-2xl bg-card-bg border border-card-border hover:border-gold/20 transition-all duration-500 h-full">
                                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                                        <item.icon className="w-5 h-5 text-gold" />
                                    </div>
                                    <h3 className="font-heading text-base font-semibold text-foreground mb-2">
                                        {item.title}
                                    </h3>
                                    {item.action ? (
                                        <a
                                            href={item.action}
                                            className="text-sm text-gold hover:text-gold-light transition-colors"
                                        >
                                            {item.info}
                                        </a>
                                    ) : (
                                        <p className="text-sm text-foreground/60">{item.info}</p>
                                    )}
                                    <p className="text-xs text-foreground/30 mt-1">
                                        {item.subInfo}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Map + Full Address */}
            <section className="py-12 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid lg:grid-cols-5 gap-8">
                        {/* Map */}
                        <FadeIn className="lg:col-span-3">
                            <div className="rounded-2xl overflow-hidden border border-card-border h-[400px] lg:h-full min-h-[400px]">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8!2d78.4078!3d17.4225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzIxLjAiTiA3OMKwMjQnMjguMSJF!5e0!3m2!1sen!2sin!4v1709500000000"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(20%)" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="The Globe Grub Location"
                                />
                            </div>
                        </FadeIn>

                        {/* Address Info */}
                        <div className="lg:col-span-2 space-y-6">
                            <FadeIn delay={0.2}>
                                <div className="p-8 rounded-2xl bg-card-bg border border-card-border">
                                    <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                                        Full Address
                                    </h3>
                                    <div className="flex items-start gap-3 mb-6">
                                        <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                                        <p className="text-sm text-foreground/50 leading-relaxed">
                                            {RESTAURANT_ADDRESS}
                                        </p>
                                    </div>
                                    <a
                                        href="https://maps.google.com/?q=17.4225,78.4078"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-background font-semibold rounded-full hover:bg-gold-light transition-all duration-300 text-sm"
                                    >
                                        <Navigation className="w-4 h-4" />
                                        Get Directions
                                    </a>
                                </div>
                            </FadeIn>

                            <FadeIn delay={0.3}>
                                <div className="p-8 rounded-2xl bg-card-bg border border-card-border">
                                    <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                                        Reserve via
                                    </h3>
                                    <div className="space-y-3">
                                        {RESERVATION_PLATFORMS.map((platform) => (
                                            <a
                                                key={platform.name}
                                                href={platform.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between px-4 py-3 rounded-lg border border-card-border bg-surface/50 hover:border-gold/20 hover:bg-surface transition-all duration-300 group"
                                            >
                                                <span className="text-sm text-foreground/60 group-hover:text-foreground transition-colors">
                                                    {platform.name}
                                                </span>
                                                <ArrowUpRight className="w-4 h-4 text-gold/40 group-hover:text-gold transition-colors" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
