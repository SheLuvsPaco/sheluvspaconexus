'use client';

import React, { useEffect, useState, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';

interface ScrambleTextProps {
    text: string;
    className?: string;
    delay?: number;
    scrambleSpeed?: number;
}

export default function ScrambleText({
    text,
    className = '',
    delay = 0,
    scrambleSpeed = 30,
}: ScrambleTextProps) {
    const [displayText, setDisplayText] = useState('');
    const elementRef = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;
        let intervalId: NodeJS.Timeout;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0] && entries[0].isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    timeoutId = setTimeout(startScramble, delay);
                }
            },
            { threshold: 0.1 }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        const startScramble = () => {
            let iteration = 0;
            const maxIterations = text.length * 3;

            intervalId = setInterval(() => {
                setDisplayText(() => {
                    return text
                        .split('')
                        .map((_char, index) => {
                            if (index < iteration / 3) {
                                return text[index];
                            }
                            return CHARS[Math.floor(Math.random() * CHARS.length)];
                        })
                        .join('');
                });

                if (iteration >= maxIterations) {
                    clearInterval(intervalId);
                    setDisplayText(text);
                }

                iteration++;
            }, scrambleSpeed);
        };

        return () => {
            clearTimeout(timeoutId);
            clearInterval(intervalId);
            observer.disconnect();
        };
    }, [text, delay, scrambleSpeed]);

    return (
        <span ref={elementRef} className={className}>
            {displayText}
        </span>
    );
}
