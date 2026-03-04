"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/animations";
import Image from "next/image";

const galleryItems = [
    { title: "Elegant Dining Hall", category: "Interior", span: "col-span-2 row-span-2", img: "/images/image.png" },
    { title: "Live Cooking Station", category: "Experience", span: "", img: "/images/image1.png" },
    { title: "Dessert Counter", category: "Food", span: "", img: "/images/image2.png" },
    { title: "Signature Mocktails", category: "Beverages", span: "col-span-2", img: "/images/image3.png" },
    { title: "Mutton Biryani", category: "Food", span: "", img: "/images/image4.png" },
    { title: "Premium Ambiance", category: "Interior", span: "", img: "/images/image 5.png" },
    { title: "Chocolate Fountain", category: "Food", span: "", img: "/images/image6.png" },
    { title: "Private Dining Area", category: "Interior", span: "col-span-2", img: "/images/image7.png" },
    { title: "Buffet Spread", category: "Food", span: "", img: "/images/image 8.png" },
    { title: "Fresh Salad Bar", category: "Food", span: "", img: "/images/image.png" },
    { title: "Grand Entrance", category: "Interior", span: "", img: "/images/image1.png" },
    { title: "Plated Starters", category: "Food", span: "", img: "/images/image2.png" },
];

const categories = ["All", "Interior", "Food", "Beverages", "Experience"];

export default function GalleryPage() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const filteredItems =
        activeFilter === "All"
            ? galleryItems
            : galleryItems.filter((item) => item.category === activeFilter);

    const goNext = useCallback(() => {
        if (selectedImage !== null) {
            setSelectedImage((prev) => (prev! + 1) % filteredItems.length);
        }
    }, [selectedImage, filteredItems.length]);

    const goPrev = useCallback(() => {
        if (selectedImage !== null) {
            setSelectedImage((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
        }
    }, [selectedImage, filteredItems.length]);

    useEffect(() => {
        if (selectedImage === null) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedImage(null);
            if (e.key === "ArrowRight") goNext();
            if (e.key === "ArrowLeft") goPrev();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [selectedImage, goNext, goPrev]);

    return (
        <>
            {/* Hero Banner */}
            <section className="relative pt-24 pb-8">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-gold/[0.02] to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
                    <FadeIn>
                        <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                            Gallery
                        </span>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                            Visual <span className="text-gold">Journey</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="max-w-2xl mx-auto text-foreground/50 leading-relaxed">
                            Take a glimpse into our world of culinary excellence and premium
                            dining ambiance.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Filter Tabs */}
            <section className="py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="flex items-center justify-center gap-2 flex-wrap">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => { setActiveFilter(cat); setSelectedImage(null); }}
                                    className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${activeFilter === cat
                                        ? "bg-gold text-background font-semibold"
                                        : "text-foreground/50 border border-card-border hover:border-gold/20 hover:text-foreground"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        layout
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]"
                    >
                        <AnimatePresence>
                            {filteredItems.map((item, i) => (
                                <motion.div
                                    key={item.title}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: i * 0.05 }}
                                    className={`group relative rounded-2xl bg-gradient-to-br from-surface to-card-bg border border-card-border overflow-hidden cursor-pointer hover:border-gold/20 transition-all duration-500 ${item.span}`}
                                    onClick={() => setSelectedImage(i)}
                                >
                                    <Image
                                        src={item.img}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                        className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                        <span className="text-[10px] uppercase tracking-widest text-gold/60">
                                            {item.category}
                                        </span>
                                        <h3 className="font-heading text-sm font-semibold text-foreground mt-1">
                                            {item.title}
                                        </h3>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Enhanced Lightbox with Navigation */}
            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-background/95 backdrop-blur-xl z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        {/* Close */}
                        <button
                            className="absolute top-6 right-6 w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-foreground/60 hover:text-gold hover:border-gold/40 transition-colors z-10"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Image counter */}
                        <div className="absolute top-6 left-6 text-sm text-foreground/40 font-mono z-10">
                            {selectedImage + 1} / {filteredItems.length}
                        </div>

                        {/* Prev Arrow */}
                        <button
                            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-gold/20 bg-background/50 backdrop-blur-sm flex items-center justify-center text-foreground/60 hover:text-gold hover:border-gold/40 transition-all z-10"
                            onClick={(e) => { e.stopPropagation(); goPrev(); }}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        {/* Next Arrow */}
                        <button
                            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-gold/20 bg-background/50 backdrop-blur-sm flex items-center justify-center text-foreground/60 hover:text-gold hover:border-gold/40 transition-all z-10"
                            onClick={(e) => { e.stopPropagation(); goNext(); }}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        {/* Main Image */}
                        <motion.div
                            key={selectedImage}
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.85, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="max-w-5xl w-full aspect-video rounded-2xl bg-gradient-to-br from-surface to-card-bg border border-gold/10 relative overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={filteredItems[selectedImage]?.img || "/images/image.png"}
                                alt={filteredItems[selectedImage]?.title || "Gallery Image"}
                                fill
                                sizes="90vw"
                                className="object-cover"
                            />
                            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background/90 to-transparent p-8 pt-20">
                                <div className="text-center relative z-10">
                                    <h3 className="font-heading text-2xl font-bold text-foreground mb-1">
                                        {filteredItems[selectedImage]?.title}
                                    </h3>
                                    <p className="text-sm text-foreground/40">
                                        {filteredItems[selectedImage]?.category} · Use arrow keys to navigate
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
