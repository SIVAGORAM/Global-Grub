"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Utensils, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { MENU_CATEGORIES } from "@/lib/constants";
import Image from "next/image";

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState(0);
    const [activeSubcategory, setActiveSubcategory] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");

    // Reset subcategory when category changes
    useEffect(() => {
        setActiveSubcategory(0);
    }, [activeCategory]);

    const isSearching = searchQuery.trim().length > 0;

    // Filter all items for the search query
    const searchResults = useMemo(() => {
        if (!isSearching) return [];
        const query = searchQuery.toLowerCase();
        const results: any[] = [];

        const categories: any = MENU_CATEGORIES;

        categories.forEach((cat: any) => {
            if (cat.items) {
                results.push(...cat.items.filter((item: any) =>
                    item.name.toLowerCase().includes(query) ||
                    item.description?.toLowerCase().includes(query)
                ));
            }
            if (cat.subcategories) {
                cat.subcategories.forEach((sub: any) => {
                    results.push(...sub.items.filter((item: any) =>
                        item.name.toLowerCase().includes(query) ||
                        item.description?.toLowerCase().includes(query)
                    ));
                });
            }
        });
        return results;
    }, [searchQuery, isSearching]);

    const currentCategory = MENU_CATEGORIES[activeCategory];
    // Cast category to any since type definitions in constants.ts may not be strict
    const typedCategory: any = currentCategory;
    const hasSubcategories = typedCategory.subcategories && typedCategory.subcategories.length > 0;

    // Safety check in case the subcategory vanishes upon hot reload
    const safeSubcategoryIndex = hasSubcategories && typedCategory.subcategories[activeSubcategory]
        ? activeSubcategory
        : 0;

    const itemsToDisplay = isSearching
        ? searchResults
        : (hasSubcategories
            ? typedCategory.subcategories[safeSubcategoryIndex].items
            : typedCategory.items || []);

    const totalItems = (cat: any) => {
        if (cat.items) return cat.items.length;
        if (cat.subcategories) return cat.subcategories.reduce((acc: number, sub: any) => acc + sub.items.length, 0);
        return 0;
    };

    return (
        <>
            {/* Hero Banner */}
            <section className="relative pt-24 pb-8">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-gold/[0.02] to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
                    <FadeIn>
                        <span className="text-xs uppercase tracking-[0.3em] text-gold mb-4 block">
                            Our Menu
                        </span>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                            A World of <span className="text-gold">Flavors</span>
                        </h1>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="max-w-2xl mx-auto text-foreground/50 leading-relaxed">
                            Explore our extensive buffet menu featuring cuisines from around
                            the globe. All items are included in your buffet price.
                        </p>
                    </FadeIn>

                    {/* Search Bar */}
                    <FadeIn delay={0.3} className="max-w-md mx-auto relative mt-8">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gold/50 group-focus-within:text-gold transition-colors" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-11 pr-4 py-3 bg-surface/50 border border-card-border rounded-full text-foreground placeholder-foreground/30 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold/50 transition-all backdrop-blur-sm shadow-sm"
                                placeholder="Search for dishes, cuisines..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Category Tabs */}
            {!isSearching && (
                <section className="py-4 sticky top-20 z-40 bg-background/95 backdrop-blur-md border-b border-card-border/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
                            {MENU_CATEGORIES.map((cat, i) => (
                                <button
                                    key={cat.name}
                                    onClick={() => setActiveCategory(i)}
                                    className={`relative px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-all duration-300 ${activeCategory === i
                                        ? "text-background font-semibold"
                                        : "text-foreground/50 hover:text-foreground border border-card-border hover:border-gold/20"
                                        }`}
                                >
                                    {activeCategory === i && (
                                        <motion.div
                                            layoutId="menu-tab"
                                            className="absolute inset-0 bg-gold rounded-full"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{cat.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Menu Items */}
            <section className="py-8 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isSearching ? "search" : activeCategory}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="mb-6 text-center sm:text-left">
                                <h2 className="font-heading text-3xl font-bold text-foreground mb-1">
                                    {isSearching ? `Search Results (${itemsToDisplay.length})` : typedCategory.name}
                                </h2>
                                <p className="text-foreground/40 mb-4">
                                    {isSearching ? `Showing results for "${searchQuery}"` : typedCategory.description}
                                </p>

                                {/* Subcategory Tabs */}
                                {hasSubcategories && !isSearching && (
                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                        {typedCategory.subcategories.map((subcat: any, i: number) => (
                                            <button
                                                key={subcat.name}
                                                onClick={() => setActiveSubcategory(i)}
                                                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm ${safeSubcategoryIndex === i
                                                    ? "bg-gold/10 text-gold border border-gold/40 shadow-[0_0_15px_rgba(201,168,76,0.15)]"
                                                    : "bg-surface text-foreground/50 border border-card-border hover:border-gold/30 hover:text-gold"
                                                    }`}
                                            >
                                                {subcat.name}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {itemsToDisplay.length === 0 ? (
                                <div className="text-center py-16 bg-surface/30 rounded-3xl border border-card-border max-w-2xl mx-auto flex flex-col items-center justify-center">
                                    <Utensils className="w-12 h-12 text-gold/30 mb-4" />
                                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">No dishes found</h3>
                                    <p className="text-foreground/50">Try searching for something else like "Paneer" or "Mocktail".</p>
                                </div>
                            ) : (
                                <StaggerContainer key={isSearching ? searchQuery : `${activeCategory}-${safeSubcategoryIndex}`} className="grid md:grid-cols-2 gap-6">
                                    {itemsToDisplay.map((item: any, i: number) => (
                                        <StaggerItem key={item.name + i}>
                                            <div className="group flex flex-col sm:flex-row items-center sm:items-start gap-5 p-6 rounded-2xl bg-gradient-to-br from-surface to-card-bg border border-card-border hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(201,168,76,0.12)] transition-all duration-500 h-full">
                                                <div className="relative w-full sm:w-32 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden flex-shrink-0 bg-surface border border-card-border group-hover:border-gold/20 transition-colors shadow-sm">
                                                    {item.image ? (
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            fill
                                                            sizes="(max-width: 640px) 100vw, 128px"
                                                            priority={i < 4}
                                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                                        />
                                                    ) : (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-card-bg">
                                                            <Utensils className="w-8 h-8 text-gold/20" />
                                                        </div>
                                                    )}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </div>
                                                <div className="flex-1 w-full text-center sm:text-left pt-2 sm:pt-0 flex flex-col justify-center h-full">
                                                    <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-3 mb-2">
                                                        <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-gold transition-colors leading-tight">
                                                            {item.name}
                                                        </h3>
                                                        <span className="inline-block text-xs font-semibold text-gold bg-gold/5 px-3 py-1.5 rounded-full border border-gold/10 whitespace-nowrap w-fit mx-auto xl:mx-0 shadow-sm shrink-0">
                                                            {item.price}
                                                        </span>
                                                    </div>
                                                    {item.description && (
                                                        <p className="text-sm text-foreground/50 leading-relaxed mx-auto xl:mx-0">
                                                            {item.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </StaggerItem>
                                    ))}
                                </StaggerContainer>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* All Categories Grid */}
            <section className="py-12 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <FadeIn className="text-center mb-10">
                        <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
                            All <span className="text-gold">Categories</span>
                        </h2>
                        <p className="text-foreground/50 max-w-xl mx-auto">
                            Browse through all our menu categories
                        </p>
                    </FadeIn>

                    <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {MENU_CATEGORIES.map((cat, i) => (
                            <StaggerItem key={cat.name}>
                                <button
                                    onClick={() => {
                                        setActiveCategory(i);
                                        window.scrollTo({ top: 300, behavior: "smooth" });
                                    }}
                                    className="group w-full p-6 sm:p-8 rounded-2xl bg-card-bg border border-card-border hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(201,168,76,0.05)] transition-all duration-500 text-center flex flex-col items-center"
                                >
                                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/5 to-gold/10 border border-gold/10 flex items-center justify-center mb-5 group-hover:border-gold/30 transition-colors shadow-inner">
                                        <Utensils className="w-6 h-6 text-gold/60 group-hover:text-gold transition-colors" />
                                    </div>
                                    <h3 className="font-heading text-lg font-bold text-foreground group-hover:text-gold transition-colors mb-2">
                                        {cat.name}
                                    </h3>
                                    <p className="text-xs text-foreground/40 font-medium tracking-wide">
                                        {totalItems(cat)} ITEMS
                                    </p>
                                </button>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>
        </>
    );
}
