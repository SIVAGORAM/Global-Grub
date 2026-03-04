"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { RESTAURANT_PHONE } from "@/lib/constants";

export default function FloatingWhatsApp() {
    const [isTooltipVisible, setIsTooltipVisible] = useState(false);

    const phoneNumber = RESTAURANT_PHONE.replace(/[^0-9]/g, "");
    const message = encodeURIComponent(
        "Hi! I'd like to reserve a table at The Globe Grub. 🍽️"
    );
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
            {/* Tooltip */}
            <AnimatePresence>
                {isTooltipVisible && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="bg-white text-gray-800 rounded-2xl shadow-2xl p-4 max-w-[260px] relative"
                    >
                        <button
                            onClick={() => setIsTooltipVisible(false)}
                            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                        >
                            <X className="w-4 h-4" />
                        </button>
                        <p className="text-sm font-semibold mb-1">
                            Reserve via WhatsApp 💬
                        </p>
                        <p className="text-xs text-gray-500 mb-3">
                            Tap below to instantly book your table!
                        </p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center py-2 bg-[#25D366] text-white text-sm font-semibold rounded-full hover:bg-[#1fb855] transition-colors"
                        >
                            Start Chat
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* WhatsApp FAB */}
            <motion.button
                onClick={() => setIsTooltipVisible(!isTooltipVisible)}
                className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-[0_0_25px_rgba(37,211,102,0.5)] transition-shadow duration-300 group"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Chat on WhatsApp"
            >
                {/* Pulse ring */}
                <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
                <MessageCircle className="w-7 h-7 text-white relative z-10" />
            </motion.button>
        </div>
    );
}
