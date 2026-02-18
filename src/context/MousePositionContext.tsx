'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { useMotionValue, useSpring, MotionValue } from 'framer-motion';

interface MousePositionContextType {
    x: MotionValue<number>;
    y: MotionValue<number>;
    smoothX: MotionValue<number>;
    smoothY: MotionValue<number>;
}

const MousePositionContext = createContext<MousePositionContextType | null>(null);

export function MousePositionProvider({ children }: { children: React.ReactNode }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring animation for "liquid" feel
    const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
    const smoothX = useSpring(x, springConfig);
    const smoothY = useSpring(y, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Normalize to 0-1 if needed, or keeping pixels for flexibility
            // Let's keep raw pixels and also window dimensions if needed later
            // For now, just raw coords is most versatile
            x.set(e.clientX);
            y.set(e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [x, y]);

    return (
        <MousePositionContext.Provider value={{ x, y, smoothX, smoothY }}>
            {children}
        </MousePositionContext.Provider>
    );
}

export function useMousePosition() {
    const context = useContext(MousePositionContext);
    if (!context) {
        throw new Error('useMousePosition must be used within a MousePositionProvider');
    }
    return context;
}
