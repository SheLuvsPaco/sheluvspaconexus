'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useMousePosition } from '@/context/MousePositionContext';

export default function SentientCursor() {
    const { smoothX, smoothY } = useMousePosition();
    const [isHoveringLink, setIsHoveringLink] = useState(false);

    useEffect(() => {
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                target.tagName === 'INPUT'
            ) {
                setIsHoveringLink(true);
            } else {
                setIsHoveringLink(false);
            }
        };

        window.addEventListener('mouseover', handleMouseOver);
        return () => window.removeEventListener('mouseover', handleMouseOver);
    }, []);

    // Spotlight effect gradient for the background "reveal"
    // We can't easily mask the *entire* page content without complex DOM manipulation or canvas
    // But we can create a "flashlight" feel by having a blend-mixed circle

    return (
        <>
            {/* The main cursor dot */}
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isHoveringLink ? 2.5 : 1,
                }}
                transition={{ duration: 0.2 }}
            />

            {/* The "Scanner" ring */}
            <motion.div
                className="fixed top-0 left-0 w-12 h-12 border border-accent/50 rounded-full pointer-events-none z-[9998]"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isHoveringLink ? 1.5 : 1,
                }}
                animate={{
                    rotate: 360,
                }}
                transition={{
                    rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                    scale: { duration: 0.2 }
                }}
            />

            {/* Hidden Data Layer (Reveal Effect) */}
            {/* This element follows mouse and masks/reveals text fixed on screen?
          Or is it a localized effect?
          Let's make it a localized effect around the cursor that reveals 
          "hidden" messages if we place them in the background.
          For now, just the cursor itself acts as the "light".
      */}
            <motion.div
                className="fixed top-0 left-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px] pointer-events-none z-[0]"
                style={{
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            />
        </>
    );
}
