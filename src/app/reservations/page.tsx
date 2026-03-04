"use client";

import React, { useState } from "react";
import {
    ArrowUpRight,
    Calendar,
    Clock,
    Users,
    Phone,
    Mail,
    User,
    MessageSquare,
    Check,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import {
    RESTAURANT_PHONE,
    RESTAURANT_HOURS,
    RESERVATION_PLATFORMS,
} from "@/lib/constants";

export default function ReservationsPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setFormData({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" });
    };

    return (
        <>
            {/* Hero Banner */}
            <section className="relative pt-24 pb-8">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-gold/[0.02] to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
                    <FadeIn>
                        <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                            Reservations
                        </span>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                            Reserve Your <span className="text-gold">Table</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="max-w-2xl mx-auto text-foreground/50 leading-relaxed">
                            Book your premium buffet experience through our reservation form
                            or your preferred platform.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Platform Links */}
            <section className="pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center mb-8">
                            <p className="text-sm text-foreground/40 uppercase tracking-widest">
                                Book via your preferred platform
                            </p>
                        </div>
                    </FadeIn>

                    <StaggerContainer className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
                        {RESERVATION_PLATFORMS.map((platform) => (
                            <StaggerItem key={platform.name}>
                                <a
                                    href={platform.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between p-6 rounded-2xl bg-card-bg border border-card-border hover:border-gold/20 transition-all duration-500"
                                >
                                    <div>
                                        <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-gold transition-colors">
                                            {platform.name}
                                        </h3>
                                        <p className="text-xs text-foreground/40 mt-1">
                                            Reserve now
                                        </p>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-gold/40 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </a>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Reservation Form */}
            <section className="py-12 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Form */}
                        <div className="lg:col-span-3">
                            <FadeIn>
                                <div className="p-8 sm:p-10 rounded-2xl bg-card-bg border border-card-border">
                                    <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                                        Direct Reservation
                                    </h2>
                                    <p className="text-sm text-foreground/40 mb-8">
                                        Fill in the form and we&apos;ll confirm your booking within 30
                                        minutes.
                                    </p>

                                    {submitted ? (
                                        <div className="text-center py-12">
                                            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                                <Check className="w-8 h-8 text-gold" />
                                            </div>
                                            <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                                                Reservation Request Sent!
                                            </h3>
                                            <p className="text-sm text-foreground/50">
                                                We&apos;ll contact you shortly to confirm your booking.
                                            </p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-5">
                                            <div className="grid sm:grid-cols-2 gap-5">
                                                <div>
                                                    <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">
                                                        Full Name
                                                    </label>
                                                    <div className="relative">
                                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                                                        <input
                                                            type="text"
                                                            required
                                                            value={formData.name}
                                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                            className="w-full pl-11 pr-4 py-3 bg-surface border border-card-border rounded-xl text-sm text-foreground placeholder:text-foreground/20 focus:border-gold/30 focus:outline-none transition-colors"
                                                            placeholder="John Doe"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">
                                                        Email
                                                    </label>
                                                    <div className="relative">
                                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                                                        <input
                                                            type="email"
                                                            required
                                                            value={formData.email}
                                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                            className="w-full pl-11 pr-4 py-3 bg-surface border border-card-border rounded-xl text-sm text-foreground placeholder:text-foreground/20 focus:border-gold/30 focus:outline-none transition-colors"
                                                            placeholder="john@example.com"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">
                                                    Phone
                                                </label>
                                                <div className="relative">
                                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                                                    <input
                                                        type="tel"
                                                        required
                                                        value={formData.phone}
                                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                        className="w-full pl-11 pr-4 py-3 bg-surface border border-card-border rounded-xl text-sm text-foreground placeholder:text-foreground/20 focus:border-gold/30 focus:outline-none transition-colors"
                                                        placeholder="+91 98765 43210"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-3 gap-5">
                                                <div>
                                                    <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">
                                                        Date
                                                    </label>
                                                    <div className="relative">
                                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                                                        <input
                                                            type="date"
                                                            required
                                                            value={formData.date}
                                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                            className="w-full pl-11 pr-4 py-3 bg-surface border border-card-border rounded-xl text-sm text-foreground focus:border-gold/30 focus:outline-none transition-colors"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">
                                                        Time
                                                    </label>
                                                    <div className="relative">
                                                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                                                        <input
                                                            type="time"
                                                            required
                                                            value={formData.time}
                                                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                                            className="w-full pl-11 pr-4 py-3 bg-surface border border-card-border rounded-xl text-sm text-foreground focus:border-gold/30 focus:outline-none transition-colors"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">
                                                        Guests
                                                    </label>
                                                    <div className="relative">
                                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                                                        <select
                                                            value={formData.guests}
                                                            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                                                            className="w-full pl-11 pr-4 py-3 bg-surface border border-card-border rounded-xl text-sm text-foreground focus:border-gold/30 focus:outline-none transition-colors appearance-none"
                                                        >
                                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                                                                <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                                                            ))}
                                                            <option value="10+">10+ Guests</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">
                                                    Special Requests
                                                </label>
                                                <div className="relative">
                                                    <MessageSquare className="absolute left-4 top-3.5 w-4 h-4 text-foreground/30" />
                                                    <textarea
                                                        rows={3}
                                                        value={formData.message}
                                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                        className="w-full pl-11 pr-4 py-3 bg-surface border border-card-border rounded-xl text-sm text-foreground placeholder:text-foreground/20 focus:border-gold/30 focus:outline-none transition-colors resize-none"
                                                        placeholder="Birthday celebration, dietary requirements..."
                                                    />
                                                </div>
                                            </div>

                                            <button
                                                type="submit"
                                                className="w-full py-4 bg-gold text-background font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] text-sm tracking-wide"
                                            >
                                                Request Reservation
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </FadeIn>
                        </div>

                        {/* Side Info */}
                        <div className="lg:col-span-2 space-y-6">
                            <FadeIn delay={0.2}>
                                <div className="p-8 rounded-2xl bg-card-bg border border-card-border">
                                    <h3 className="font-heading text-lg font-semibold text-foreground mb-4">
                                        Reservation Info
                                    </h3>
                                    <ul className="space-y-4 text-sm">
                                        <li className="flex items-start gap-3">
                                            <Clock className="w-4 h-4 text-gold mt-0.5" />
                                            <div>
                                                <p className="text-foreground/70">Opening Hours</p>
                                                <p className="text-foreground/40">{RESTAURANT_HOURS}</p>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Users className="w-4 h-4 text-gold mt-0.5" />
                                            <div>
                                                <p className="text-foreground/70">Dining Duration</p>
                                                <p className="text-foreground/40">
                                                    Guests usually spend around 2 hours
                                                </p>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Phone className="w-4 h-4 text-gold mt-0.5" />
                                            <div>
                                                <p className="text-foreground/70">Call Us</p>
                                                <a
                                                    href={`tel:${RESTAURANT_PHONE}`}
                                                    className="text-gold hover:text-gold-light transition-colors"
                                                >
                                                    {RESTAURANT_PHONE}
                                                </a>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </FadeIn>

                            <FadeIn delay={0.3}>
                                <div className="p-8 rounded-2xl bg-gradient-to-br from-gold/10 to-card-bg border border-gold/20">
                                    <h3 className="font-heading text-lg font-semibold text-foreground mb-3">
                                        Important Notes
                                    </h3>
                                    <ul className="space-y-3 text-sm text-foreground/50">
                                        <li className="flex items-start gap-2">
                                            <span className="text-gold mt-0.5">•</span>
                                            Reservations are recommended, especially on weekends
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-gold mt-0.5">•</span>
                                            All-you-can-eat buffet with unlimited servings
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-gold mt-0.5">•</span>
                                            Vegetarian options are available throughout the menu
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-gold mt-0.5">•</span>
                                            Please inform us of any dietary restrictions
                                        </li>
                                    </ul>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
