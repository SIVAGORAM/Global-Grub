"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ChefHat,
  Clock,
  MapPin,
  Utensils,
  GlassWater,
  CakeSlice,
  Flame,
  ArrowRight,
  Users,
  Award,
  Check,
  Quote,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { useInView } from "framer-motion";
import {
  RESTAURANT_RATING,
  RESTAURANT_REVIEWS,
  RESTAURANT_HOURS,
  PRICING,
  REVIEWS,
  RESERVATION_PLATFORMS,
} from "@/lib/constants";

const heroImages = [
  "/images/image.png",
  "/images/image1.png",
  "/images/image2.png",
  "/images/image3.png",
  "/images/image4.png",
];

/* ===================== HERO SLIDESHOW ===================== */
function HeroSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.7, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={heroImages[currentIndex]}
            alt="The Globe Grub Restaurant"
            fill
            className="object-cover"
            priority={currentIndex === 0}
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ===================== HERO SECTION ===================== */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      {/* Auto-cycling background slideshow */}
      <HeroSlideshow />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background z-[1]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08)_0%,transparent_70%)] z-[1]" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />
      <div className="absolute top-20 right-10 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/20 bg-gold/5 mb-8"
        >
          <Star className="w-3.5 h-3.5 text-gold fill-gold" />
          <span className="text-xs uppercase tracking-widest text-gold">
            {RESTAURANT_RATING} ★ Rated by {RESTAURANT_REVIEWS} Diners
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          <span className="text-foreground">Experience a Global</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold">
            Buffet Like Never Before
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl mx-auto text-lg text-foreground/50 mb-10 leading-relaxed"
        >
          Discover flavors from around the world at Hyderabad&apos;s most premium
          buffet destination. International cuisines, live stations, and
          exquisite desserts await.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/reservations"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gold text-background font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] text-sm tracking-wide"
          >
            Reserve Your Table
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 px-8 py-4 border border-gold/30 text-gold font-semibold rounded-full hover:bg-gold/10 transition-all duration-300 text-sm tracking-wide"
          >
            Explore Menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
        >
          {[
            { icon: Award, value: 4.7, label: "Rating", suffix: "★", decimals: 1 },
            { icon: Utensils, value: 100, label: "Menu Items", suffix: "+", decimals: 0 },
            { icon: Users, value: 5250, label: "Happy Diners", suffix: "+", decimals: 0, format: true },
            { icon: Clock, value: 2, label: "Dining Experience", suffix: " Hrs", decimals: 0 },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <stat.icon className="w-5 h-5 text-gold mx-auto mb-2" />
              <div className="text-2xl font-heading font-bold text-foreground">
                <CountUp end={stat.value} decimals={stat.decimals} suffix={stat.suffix} format={stat.format} />
              </div>
              <div className="text-xs text-foreground/40 uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-gold/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-gold/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

/* ===================== COUNT UP COMPONENT ===================== */
function CountUp({ end, decimals = 0, suffix = "", format = false }: { end: number; decimals?: number; suffix?: string; format?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * end);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end]);

  const display = format
    ? Math.round(count).toLocaleString("en-IN")
    : decimals > 0
      ? count.toFixed(decimals)
      : Math.round(count).toString();

  return <span ref={ref}>{display}{suffix}</span>;
}

/* ===================== CUISINE MARQUEE ===================== */
function CuisineMarquee() {
  const cuisines = [
    { flag: "🇮🇳", name: "Indian" },
    { flag: "🇮🇹", name: "Italian" },
    { flag: "🇹🇭", name: "Thai" },
    { flag: "🇲🇽", name: "Mexican" },
    { flag: "🇯🇵", name: "Japanese" },
    { flag: "🇨🇳", name: "Chinese" },
    { flag: "🇫🇷", name: "French" },
    { flag: "🇱🇧", name: "Lebanese" },
    { flag: "🇺🇸", name: "American" },
    { flag: "🇬🇧", name: "Continental" },
    { flag: "🇰🇷", name: "Korean" },
    { flag: "🇸🇦", name: "Arabian" },
  ];

  // Duplicate for infinite scroll
  const items = [...cuisines, ...cuisines];

  return (
    <section className="py-6 overflow-hidden border-y border-gold/10 bg-surface/30">
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {items.map((c, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2.5 mx-8 text-sm font-medium text-foreground/60"
            >
              <span className="text-xl">{c.flag}</span>
              <span className="uppercase tracking-[0.2em] text-xs">{c.name}</span>
              <span className="text-gold/30 ml-6">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===================== CHEF'S PICK SPOTLIGHT ===================== */
function ChefsPick() {
  return (
    <section className="py-14 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,168,76,0.06)_0%,transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <FadeIn direction="left" delay={0.1}>
            <div className="relative group cursor-pointer">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-gold/10 bg-gradient-to-br from-surface to-card-bg relative shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=800&auto=format&fit=crop"
                  alt="Chef's Special Dish"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                {/* Floating badge */}
                <div className="absolute top-6 left-6 px-4 py-2 bg-gold/90 backdrop-blur-sm text-background text-[10px] uppercase tracking-[0.25em] font-bold rounded-full flex items-center gap-2 shadow-lg">
                  <ChefHat className="w-3.5 h-3.5" />
                  Chef&apos;s Pick
                </div>
              </div>
              {/* Decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-gold/20 to-gold/5 rounded-3xl blur-xl -z-10 group-hover:from-gold/30 group-hover:to-gold/10 transition-all duration-700" />
            </div>
          </FadeIn>

          {/* Content */}
          <div>
            <FadeIn delay={0.1}>
              <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                ★ Signature Selection
              </span>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Today&apos;s <span className="text-gold">Chef&apos;s Pick</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.3}>
              <h3 className="font-heading text-2xl text-gold/80 mb-4">
                Hyderabadi Mutton Biryani
              </h3>
            </FadeIn>
            <FadeIn delay={0.4}>
              <p className="text-foreground/50 leading-relaxed mb-6">
                Our legendary Dum Biryani — slow-cooked with tender mutton,
                aged basmati rice, and a secret blend of 23 aromatic spices.
                Hand-layered and sealed with dough for the perfect dum.
                Every serve is a celebration of Hyderabad&apos;s royal culinary heritage.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Slow Cooked", "23 Spices", "Dum Style", "Royal Recipe"].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 text-[10px] uppercase tracking-widest bg-gold/5 text-gold border border-gold/15 rounded-full font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.6}>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-background font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] text-sm tracking-wide"
              >
                Explore Full Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===================== ABOUT PREVIEW ===================== */
function AboutPreview() {
  return (
    <section className="py-14 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.04)_0%,transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <FadeIn>
              <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                Our Story
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                A Multicultural
                <br />
                <span className="text-gold">Culinary Journey</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-foreground/50 leading-relaxed mb-6">
                The Globe Grub is more than a restaurant — it&apos;s a passport to
                flavors from every corner of the world. Our premium buffet
                brings together the finest cuisines, crafted by expert chefs
                using the freshest ingredients.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-foreground/50 leading-relaxed mb-8">
                From the aromatic spices of Indian biryani to the delicate
                flavors of Thai curries, every dish tells a story of culinary
                excellence. Come hungry, leave inspired.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium group"
              >
                Discover Our Story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>

          {/* Image placeholder with decorative elements */}
          <FadeIn direction="right" delay={0.2}>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-surface to-card-bg border border-gold/10 overflow-hidden relative">
                <Image
                  src="/images/image1.png"
                  alt="Premium Dining Experience at The Globe Grub"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              {/* Decorative border */}
              <div className="absolute -top-4 -right-4 w-full h-full rounded-2xl border border-gold/10 -z-10" />
              {/* Info card floating */}
              <div className="absolute -bottom-6 -left-6 bg-card-bg border border-gold/15 rounded-xl px-6 py-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Jubilee Hills</p>
                    <p className="text-xs text-foreground/40">Hyderabad</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ===================== BUFFET EXPERIENCE ===================== */
function BuffetExperience() {
  const experiences = [
    {
      icon: Utensils,
      title: "Global Cuisines",
      description:
        "Journey through Italian, Thai, Indian, Continental, and more — all under one roof.",
    },
    {
      icon: Flame,
      title: "Live Cooking Stations",
      description:
        "Watch our master chefs prepare your favorites fresh, right before your eyes.",
    },
    {
      icon: CakeSlice,
      title: "Dessert Paradise",
      description:
        "Indulge in our Belgian chocolate fountain, artisanal cakes, and fresh cut fruits.",
    },
    {
      icon: GlassWater,
      title: "Crafted Mocktails",
      description:
        "Refresh your palate with our handcrafted mocktails and premium beverages.",
    },
  ];

  return (
    <section className="py-14 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-10">
          <FadeIn>
            <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
              The Experience
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              A Feast for <span className="text-gold">Every Sense</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="max-w-2xl mx-auto text-foreground/50 leading-relaxed">
              Our buffet isn&apos;t just about food — it&apos;s an immersive
              gastronomical experience that engages all your senses.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, i) => (
            <StaggerItem key={i}>
              <div className="group relative p-8 rounded-2xl bg-card-bg border border-card-border hover:border-gold/20 transition-all duration-500 h-full">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                    <exp.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-foreground/50 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ===================== MENU HIGHLIGHTS ===================== */
function MenuHighlights() {
  const highlights = [
    { name: "Chocolate Fountain", tag: "Signature" },
    { name: "Mutton Biryani", tag: "Popular" },
    { name: "Crafted Mocktails", tag: "Refreshing" },
    { name: "Fresh Cut Fruits", tag: "Healthy" },
    { name: "Artisanal Cakes", tag: "Sweet" },
    { name: "Crispy Corn", tag: "Starter" },
  ];

  return (
    <section className="py-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <FadeIn>
            <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
              Our Specialties
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Menu <span className="text-gold">Highlights</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="max-w-2xl mx-auto text-foreground/50">
              Discover the crowd favorites that keep our guests coming back for
              more.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {highlights.map((item, i) => (
            <StaggerItem key={i}>
              <div className="group relative aspect-[4/3] rounded-2xl bg-gradient-to-br from-surface to-card-bg border border-card-border overflow-hidden cursor-pointer hover:border-gold/20 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <Utensils className="w-12 h-12 text-gold" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 text-[10px] uppercase tracking-widest bg-gold/10 text-gold rounded-full mb-3 border border-gold/20">
                    {item.tag}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.4} className="text-center mt-10">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold/30 text-gold font-medium rounded-full hover:bg-gold/10 transition-all duration-300 text-sm tracking-wide"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

/* ===================== PRICING SECTION ===================== */
function PricingSection() {
  return (
    <section className="py-14 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-10">
          <FadeIn>
            <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
              Pricing
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Buffet <span className="text-gold">Packages</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="max-w-2xl mx-auto text-foreground/50">
              All-inclusive pricing with unlimited food, desserts, and beverages.
            </p>
          </FadeIn>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING.map((plan, i) => (
            <StaggerItem key={i}>
              <div
                className={`relative group p-8 rounded-2xl border transition-all duration-500 h-full flex flex-col ${plan.popular
                  ? "bg-gradient-to-b from-gold/10 to-card-bg border-gold/30 shadow-[0_0_40px_rgba(201,168,76,0.08)]"
                  : "bg-card-bg border-card-border hover:border-gold/20"
                  }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-background text-[10px] uppercase tracking-widest font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-1">
                    {plan.title}
                  </h3>
                  <p className="text-xs text-foreground/40">{plan.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-heading font-bold text-gold">
                    {plan.price}
                  </span>
                  <span className="text-sm text-foreground/40 ml-1">/person</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-foreground/60">
                      <Check className="w-4 h-4 text-gold flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/reservations"
                  className={`w-full py-3 rounded-full text-sm font-medium text-center transition-all duration-300 block ${plan.popular
                    ? "bg-gold text-background hover:bg-gold-light hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]"
                    : "border border-gold/30 text-gold hover:bg-gold/10"
                    }`}
                >
                  Reserve Now
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ===================== REVIEWS SECTION ===================== */
function ReviewsSection() {
  return (
    <section className="py-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <FadeIn>
            <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
              Testimonials
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              What Our <span className="text-gold">Guests Say</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex items-center justify-center gap-2 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-gold fill-gold"
                />
              ))}
              <span className="text-foreground/60 text-sm ml-2">
                {RESTAURANT_RATING} from {RESTAURANT_REVIEWS} reviews
              </span>
            </div>
          </FadeIn>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <StaggerItem key={i}>
              <div className="group relative p-8 rounded-2xl bg-card-bg border border-card-border hover:border-gold/20 transition-all duration-500 h-full">
                <Quote className="w-8 h-8 text-gold/10 mb-4" />
                <p className="text-foreground/60 text-sm leading-relaxed mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="text-xs text-foreground/40">{review.date}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 text-gold fill-gold" />
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ===================== RESERVATION CTA ===================== */
function ReservationCTA() {
  return (
    <section className="py-14 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-background to-deep-red/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-3xl" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <FadeIn>
          <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
            Join Us
          </span>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready for a <span className="text-gold">Global Feast</span>?
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-foreground/50 mb-8 max-w-xl mx-auto leading-relaxed">
            Reserve your table today and embark on a culinary journey spanning
            continents. Walk-ins are welcome, but reservations guarantee your
            spot.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link
              href="/reservations"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gold text-background font-semibold rounded-full hover:bg-gold-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)] text-sm tracking-wide"
            >
              <Phone className="w-4 h-4" />
              Reserve Your Table
            </Link>
            <a
              href="tel:+918341963277"
              className="inline-flex items-center gap-2 px-8 py-4 border border-gold/30 text-gold font-semibold rounded-full hover:bg-gold/10 transition-all duration-300 text-sm tracking-wide"
            >
              Call Us Now
            </a>
          </div>
        </FadeIn>
        <FadeIn delay={0.4}>
          <div className="flex items-center justify-center gap-6">
            {RESERVATION_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-foreground/40 hover:text-gold transition-colors group"
              >
                {platform.name}
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </FadeIn>

        {/* Hours */}
        <FadeIn delay={0.5}>
          <div className="mt-12 inline-flex items-center gap-2 text-sm text-foreground/30">
            <Clock className="w-4 h-4" />
            Open daily: {RESTAURANT_HOURS}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ===================== HOME PAGE ===================== */
export default function Home() {
  return (
    <>
      <HeroSection />
      <CuisineMarquee />
      <AboutPreview />
      <BuffetExperience />
      <ChefsPick />
      <MenuHighlights />
      <PricingSection />
      <ReviewsSection />
      <ReservationCTA />
    </>
  );
}
