"use client";

import React from "react";
import Link from "next/link";
import {
    Globe,
    ChefHat,
    Award,
    Users,
    Heart,
    ArrowRight,
    Clock,
    MapPin,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { RESTAURANT_HOURS } from "@/lib/constants";
import Image from "next/image";

export default function AboutPage() {
    return (
        <>
            {/* Hero Banner */}
            <section className="relative pt-24 pb-8">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-gold/[0.02] to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
                    <FadeIn>
                        <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                            About Us
                        </span>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                            Our <span className="text-gold">Story</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="max-w-2xl mx-auto text-foreground/50 leading-relaxed">
                            Born from a passion for global flavors and premium dining, The
                            Globe Grub brings the world&apos;s finest cuisines to Hyderabad.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <FadeIn>
                            <div className="space-y-6">
                                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                                    A Global <span className="text-gold">Gastronomical</span>{" "}
                                    Experience
                                </h2>
                                <p className="text-foreground/50 leading-relaxed">
                                    The Globe Grub is a multicultural buffet restaurant offering a
                                    global gastronomical experience. Our guests explore vibrant
                                    flavors from around the world through an extensive buffet
                                    selection featuring international cuisines, live food stations,
                                    exquisite desserts, and handcrafted beverages.
                                </p>
                                <p className="text-foreground/50 leading-relaxed">
                                    We believe that dining is not just about food — it&apos;s about
                                    creating memories. Every element of The Globe Grub, from our
                                    carefully curated menu to our elegant ambiance, is designed to
                                    deliver a truly premium dining experience.
                                </p>
                                <p className="text-foreground/50 leading-relaxed">
                                    Located in the heart of Jubilee Hills, Hyderabad, we invite
                                    you to embark on a culinary journey that spans continents,
                                    cultures, and cuisines.
                                </p>
                            </div>
                        </FadeIn>

                        <FadeIn direction="right" delay={0.2}>
                            <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-surface to-card-bg border border-gold/10 overflow-hidden">
                                <Image
                                    src="/images/image2.png"
                                    alt="The Globe Grub Interior"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                                <div className="absolute -top-4 -right-4 w-full h-full rounded-2xl border border-gold/10 -z-10" />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-12 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center mb-10">
                        <FadeIn>
                            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                                Why Choose <span className="text-gold">The Globe Grub</span>
                            </h2>
                        </FadeIn>
                    </div>

                    <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: ChefHat,
                                title: "Expert Chefs",
                                description: "Our world-class chefs bring decades of culinary expertise from across the globe.",
                            },
                            {
                                icon: Award,
                                title: "Premium Quality",
                                description: "We source only the freshest, highest-quality ingredients for every dish.",
                            },
                            {
                                icon: Heart,
                                title: "Warm Hospitality",
                                description: "Our attentive staff ensures every guest feels welcome and well-cared-for.",
                            },
                            {
                                icon: Users,
                                title: "5,250+ Happy Diners",
                                description: "Thousands of satisfied guests rate us 4.7 stars for our exceptional dining experience.",
                            },
                        ].map((value, i) => (
                            <StaggerItem key={i}>
                                <div className="group text-center p-8 rounded-2xl bg-card-bg border border-card-border hover:border-gold/20 transition-all duration-500">
                                    <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold/20 transition-colors">
                                        <value.icon className="w-7 h-7 text-gold" />
                                    </div>
                                    <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                                        {value.title}
                                    </h3>
                                    <p className="text-sm text-foreground/50">
                                        {value.description}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Visit Info */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto">
                        <FadeIn>
                            <div className="p-10 rounded-2xl bg-gradient-to-br from-card-bg to-surface border border-gold/10 text-center">
                                <h2 className="font-heading text-3xl font-bold text-foreground mb-6">
                                    Visit <span className="text-gold">Us Today</span>
                                </h2>
                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center justify-center gap-2 text-foreground/50">
                                        <Clock className="w-4 h-4 text-gold" />
                                        <span>Open daily: {RESTAURANT_HOURS}</span>
                                    </div>
                                    <div className="flex items-center justify-center gap-2 text-foreground/50">
                                        <MapPin className="w-4 h-4 text-gold" />
                                        <span>Jubilee Hills, Hyderabad</span>
                                    </div>
                                </div>
                                <Link
                                    href="/reservations"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-gold text-background font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] text-sm"
                                >
                                    Reserve Your Table
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </>
    );
}
