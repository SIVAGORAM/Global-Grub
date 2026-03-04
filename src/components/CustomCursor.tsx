"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring follow for the outer ring
    const springX = useSpring(mouseX, { stiffness: 150, damping: 15 });
    const springY = useSpring(mouseY, { stiffness: 150, damping: 15 });

    useEffect(() => {
        // Only show on desktop (no touch devices)
        const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice) return;

        setIsVisible(true);

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleMouseEnterInteractive = () => setIsHovering(true);
        const handleMouseLeaveInteractive = () => setIsHovering(false);

        window.addEventListener("mousemove", handleMouseMove);

        // Detect hovering over interactive elements
        const interactiveElements = document.querySelectorAll("a, button, [role='button'], input, textarea, select");
        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", handleMouseEnterInteractive);
            el.addEventListener("mouseleave", handleMouseLeaveInteractive);
        });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", handleMouseEnterInteractive);
                el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
            });
        };
    }, [mouseX, mouseY]);

    if (!isVisible) return null;

    return (
        <>
            {/* Outer ring - follows with spring delay */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            >
                <motion.div
                    className="rounded-full border border-gold/50"
                    animate={{
                        width: isHovering ? 48 : 32,
                        height: isHovering ? 48 : 32,
                        borderColor: isHovering ? "rgba(201,168,76,0.8)" : "rgba(201,168,76,0.4)",
                    }}
                    transition={{ duration: 0.2 }}
                />
            </motion.div>

            {/* Inner dot - no delay, precise */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9998]"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
            >
                <motion.div
                    className="rounded-full bg-gold"
                    animate={{
                        width: isHovering ? 8 : 4,
                        height: isHovering ? 8 : 4,
                        opacity: isHovering ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.15 }}
                />
            </motion.div>
        </>
    );
}
