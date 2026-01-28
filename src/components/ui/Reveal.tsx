"use client";

import { motion, useInView, useAnimation, type Variant } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right";
    once?: boolean;
}

export function Reveal({
    children,
    className,
    delay = 0,
    duration = 0.6,
    direction = "up",
    once = true,
}: RevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once, margin: "-10% 0px" });
    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        }
    }, [isInView, mainControls]);

    const variants = {
        hidden: {
            opacity: 0,
            y: direction === "up" ? 30 : direction === "down" ? -30 : 0,
            x: direction === "left" ? 30 : direction === "right" ? -30 : 0,
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            transition: {
                duration: duration,
                delay: delay,
                ease: "easeOut",
            },
        },
    } as const;

    return (
        <motion.div
            ref={ref}
            variants={variants}
            initial="hidden"
            animate={mainControls}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}
