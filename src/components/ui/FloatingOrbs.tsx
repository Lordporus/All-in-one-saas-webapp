"use client";

import { motion } from "framer-motion";

export function FloatingOrbs() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Orb 1 - Cyan/Teal */}
            <motion.div
                className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[100px]"
                animate={{
                    x: [0, 100, 0],
                    y: [0, 50, 0],
                    opacity: [0.2, 0.3, 0.2],
                    scale: [1, 1.1, 1]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Orb 2 - Purple */}
            <motion.div
                className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-purple-500/20 blur-[100px]"
                animate={{
                    x: [0, -50, 0],
                    y: [0, 100, 0],
                    opacity: [0.15, 0.25, 0.15],
                    scale: [1, 1.2, 1]
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
            />

            {/* Orb 3 - Blue/Accent */}
            <motion.div
                className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px]"
                animate={{
                    x: [0, 50, 0],
                    y: [0, -50, 0],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 5
                }}
            />

            {/* Accent Sparkle 1 */}
            <motion.div
                className="absolute top-[30%] left-[20%] w-1 h-1 bg-white rounded-full blur-[1px]"
                animate={{
                    opacity: [0, 0.8, 0],
                    scale: [0, 1.5, 0]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatDelay: 5,
                    ease: "easeInOut"
                }}
            />

            {/* Accent Sparkle 2 */}
            <motion.div
                className="absolute top-[60%] right-[30%] w-1 h-1 bg-cyan-200 rounded-full blur-[1px]"
                animate={{
                    opacity: [0, 0.6, 0],
                    scale: [0, 1.5, 0]
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    repeatDelay: 7,
                    ease: "easeInOut"
                }}
            />
        </div>
    );
}
