"use client";

import { ArrowRight, Zap, Target, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function HowItWorks() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const steps = [
        {
            icon: <Zap className="w-8 h-8 text-primary" />,
            number: "01",
            title: "Connect Your Channels",
            description: "Integrate your website, WhatsApp, and phone in 60 seconds",
            outcome: "Zero setup friction"
        },
        {
            icon: <Target className="w-8 h-8 text-primary" />,
            number: "02",
            title: "AI Filters & Qualifies",
            description: "Every lead is verified, scored, and enriched before it reaches you",
            outcome: "Only talk to buyers"
        },
        {
            icon: <Rocket className="w-8 h-8 text-primary" />,
            number: "03",
            title: "Calendar Fills Automatically",
            description: "Qualified prospects book meetings while you sleep",
            outcome: "Revenue on autopilot"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1] as const
            }
        }
    };

    return (
        <section className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
            {/* Ambient background effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                        Simple Process
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
                        From Setup to Sales
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-primary">
                            in 3 Steps
                        </span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        No complex integrations. No manual work. Just results.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid md:grid-cols-3 gap-12 relative max-w-6xl mx-auto"
                >
                    {/* Flowing connector line with animated dots */}
                    <div className="hidden md:block absolute top-[72px] left-[20%] right-[20%] h-[2px]">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                        <motion.div
                            className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full shadow-lg shadow-primary/50"
                            initial={{ left: "0%" }}
                            animate={isInView ? { left: "100%" } : {}}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,
                                repeatDelay: 1
                            }}
                        />
                    </div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="flex flex-col items-center text-center group relative"
                        >
                            {/* Step number badge */}
                            <div className="absolute -top-2 -left-2 w-10 h-10 rounded-full bg-slate-800/80 border border-primary/30 flex items-center justify-center backdrop-blur-sm z-10">
                                <span className="text-primary text-sm font-bold">{step.number}</span>
                            </div>

                            {/* Icon container with advanced hover effects */}
                            <div className="relative w-32 h-32 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 flex items-center justify-center mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:border-primary/50 overflow-hidden">
                                {/* Animated background glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <motion.div
                                    className="absolute inset-0 bg-primary/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100"
                                    animate={{
                                        scale: [1, 1.2, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                />

                                {/* Icon with rotation animation on hover */}
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                    className="relative z-10"
                                >
                                    {step.icon}
                                </motion.div>

                                {/* Shine effect on hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                                {step.title}
                            </h3>
                            <p className="text-slate-400 mb-4 leading-relaxed">
                                {step.description}
                            </p>

                            {/* Outcome badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20 text-primary text-sm font-medium group-hover:bg-primary/10 group-hover:border-primary/40 transition-all duration-300">
                                <ArrowRight className="w-4 h-4" />
                                {step.outcome}
                            </div>

                            {/* Connecting arrow for mobile */}
                            {index < steps.length - 1 && (
                                <div className="md:hidden mt-8 flex items-center justify-center">
                                    <ArrowRight className="w-6 h-6 text-primary/50" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-16"
                >
                    <p className="text-slate-400 text-lg">
                        Ready to automate your sales pipeline?
                    </p>
                </motion.div>
            </div>
        </section>
    );
}