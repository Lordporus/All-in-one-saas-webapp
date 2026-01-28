"use client";

import { motion } from "framer-motion";

const logos = [
    "Stripe",
    "Notion",
    "Intercom",
    "Databricks",
    "Zapier",
    "Figma",
    "Brex",
    "Asana",
    "PagerDuty",
    "Plaid",
    "StubHub",
];

export function LogoMarquee() {
    // Duplicate logos for seamless loop
    const duplicatedLogos = [...logos, ...logos];

    return (
        <section className="relative py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
            {/* Ambient glow effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 mb-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                    Trusted by industry leaders
                </h2>
                <p className="text-slate-400 text-lg">
                    Join thousands of companies already building with us
                </p>
            </div>

            <div className="relative">
                {/* Fade masks on edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

                {/* Top row - moves left */}
                <div className="mb-8 overflow-hidden">
                    <motion.div
                        className="flex gap-12 items-center"
                        animate={{
                            x: [0, -50 * logos.length],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 25,
                                ease: "linear",
                            },
                        }}
                        whileHover={{ animationPlayState: "paused" }}
                    >
                        {duplicatedLogos.map((logo, index) => (
                            <div
                                key={`top-${index}`}
                                className="flex-shrink-0 group cursor-pointer"
                            >
                                <div className="relative px-8 py-6 rounded-xl border border-slate-800/50 bg-slate-900/30 backdrop-blur-sm hover:border-cyan-500/30 hover:bg-slate-800/40 transition-all duration-300 hover:scale-105">
                                    {/* Subtle glow on hover */}
                                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <span className="relative text-xl font-semibold text-slate-300 group-hover:text-white transition-colors duration-300 whitespace-nowrap">
                                        {logo}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Bottom row - moves right */}
                <div className="overflow-hidden">
                    <motion.div
                        className="flex gap-12 items-center"
                        animate={{
                            x: [-50 * logos.length, 0],
                        }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 25,
                                ease: "linear",
                            },
                        }}
                        whileHover={{ animationPlayState: "paused" }}
                    >
                        {duplicatedLogos.map((logo, index) => (
                            <div
                                key={`bottom-${index}`}
                                className="flex-shrink-0 group cursor-pointer"
                            >
                                <div className="relative px-8 py-6 rounded-xl border border-slate-800/50 bg-slate-900/30 backdrop-blur-sm hover:border-cyan-500/30 hover:bg-slate-800/40 transition-all duration-300 hover:scale-105">
                                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <span className="relative text-xl font-semibold text-slate-300 group-hover:text-white transition-colors duration-300 whitespace-nowrap">
                                        {logo}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}