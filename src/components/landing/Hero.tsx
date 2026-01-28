"use client";

import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { BookDemoModal } from "@/components/common/BookDemoModal";
import { FloatingOrbs } from "@/components/ui/FloatingOrbs";

export function Hero() {
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

    return (
        <section className="relative min-h-[70vh] w-full overflow-hidden flex items-center justify-center">
            {/* Background Animations */}
            <FloatingOrbs />

            {/* Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-50 mix-blend-overlay pointer-events-none"
            >
                <source src="/webm/Hero section.webm" type="video/webm" />
            </video>

            {/* Light Overlay to ensure text readability but keep video bright */}
            <div className="absolute inset-0 bg-black/10 z-0" />

            {/* Content Wrapped in Semi-Transparent Card */}
            <div className="relative z-10 container mx-auto px-4 flex justify-center">
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 text-center max-w-4xl flex flex-col items-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-white mb-6 leading-[1.1]"
                    >
                        Automate Leads. <br className="hidden md:block" />
                        Automate Conversations. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-200">Grow Faster.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-slate-200 max-w-2xl mb-8 font-medium drop-shadow-md"
                    >
                        From raw data to booked meetings — one automated system with verified leads and AI receptionists.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-primary font-bold tracking-wide uppercase text-sm mb-8 bg-black/30 px-4 py-2 rounded-full"
                    >
                        Stop chasing leads. Let the system work for you.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto z-20"
                    >
                        <Link href="/products">
                            <Button size="lg" className="text-lg w-full sm:w-auto h-14 px-8 shadow-lg shadow-primary/20">Explore Products</Button>
                        </Link>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-lg w-full sm:w-auto h-14 px-8 bg-black/40 border-white/20 hover:bg-black/60"
                            onClick={() => setIsDemoModalOpen(true)}
                        >
                            Book a Demo
                        </Button>
                    </motion.div>
                </div>
            </div>

            <BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
        </section >
    );
}
