"use client";

import { ShieldCheck, MessageSquareText, Zap, CircuitBoard, ChevronRight } from "lucide-react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export function FeaturesDeepDive() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    const features = [
        {
            icon: <ShieldCheck className="w-6 h-6 text-green-400" />,
            iconBg: "bg-green-500/10",
            glowColor: "shadow-green-500/20",
            title: "Verified Lead Intelligence",
            description: "Every lead arrives pre-validated with real-time contact verification and intent scoring.",
            metric: "95% validity rate",
            extraLine: "WhatsApp status checked before delivery"
        },
        {
            icon: <MessageSquareText className="w-6 h-6 text-blue-400" />,
            iconBg: "bg-blue-500/10",
            glowColor: "shadow-blue-500/20",
            title: "Autonomous AI Agent",
            description: "24/7 intelligent receptionist that qualifies, engages, and books meetings on autopilot.",
            metric: "Responds in <10s",
            extraLine: "Handles unlimited conversations simultaneously"
        },
        {
            icon: <Zap className="w-6 h-6 text-yellow-400" />,
            iconBg: "bg-yellow-500/10",
            glowColor: "shadow-yellow-500/20",
            title: "Instant Deployment",
            description: "Launch your complete sales automation pipeline with pre-built industry templates.",
            metric: "Live in <60 mins",
            extraLine: "20+ industry-specific templates included"
        },
        {
            icon: <CircuitBoard className="w-6 h-6 text-purple-400" />,
            iconBg: "bg-purple-500/10",
            glowColor: "shadow-purple-500/20",
            title: "Zero-Touch Operations",
            description: "Fully autonomous system designed to scale revenue without added headcount.",
            metric: "Saves 40+ hrs/week",
            extraLine: "No manual intervention required"
        }
    ];

    // Scroll to specific card
    const scrollToCard = (index: number) => {
        const card = cardRefs.current[index];
        if (!card) return;

        card.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest"
        });
        setActiveIndex(index);
    };

    // Handle next arrow click
    const handleNext = () => {
        const nextIndex = (activeIndex + 1) % features.length;
        scrollToCard(nextIndex);
    };

    // Handle card click
    const handleCardClick = (index: number) => {
        if (index !== activeIndex) {
            scrollToCard(index);
        }
    };

    // Handle scroll snap
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        let scrollTimeout: NodeJS.Timeout;

        const handleScroll = () => {
            clearTimeout(scrollTimeout);

            scrollTimeout = setTimeout(() => {
                if (isDragging) return;

                const cardWidth = container.scrollWidth / features.length;
                const scrollPosition = container.scrollLeft + container.offsetWidth / 2;
                const newIndex = Math.round(scrollPosition / cardWidth) - 1;

                const clampedIndex = Math.max(0, Math.min(newIndex, features.length - 1));

                if (clampedIndex !== activeIndex) {
                    setActiveIndex(clampedIndex);
                }
            }, 150);
        };

        container.addEventListener("scroll", handleScroll);
        return () => {
            container.removeEventListener("scroll", handleScroll);
            clearTimeout(scrollTimeout);
        };
    }, [activeIndex, features.length, isDragging]);

    return (
        <section className="py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden">
            {/* Enhanced background effects */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />

            <div className="container mx-auto px-4" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                        Powered by AI
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
                        <span className="text-white">The Core </span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-cyan-400 to-primary">
                            Engine
                        </span>
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        A complete business automation system that runs your sales pipeline end-to-end
                    </p>
                </motion.div>

                {/* Carousel Container */}
                <div className="relative max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Scrollable Cards Container */}
                        <div
                            ref={scrollContainerRef}
                            className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-8"
                            style={{
                                paddingLeft: 'calc(50% - 210px)',
                                paddingRight: 'calc(50% - 210px)'
                            }}
                            onMouseDown={() => setIsDragging(true)}
                            onMouseUp={() => setIsDragging(false)}
                            onMouseLeave={() => setIsDragging(false)}
                        >
                            {features.map((feature, index) => {
                                const isActive = index === activeIndex;
                                const distance = Math.abs(index - activeIndex);

                                return (
                                    <motion.div
                                        key={index}
                                        ref={(el) => { cardRefs.current[index] = el; }}
                                        className="flex-shrink-0 w-[85vw] md:w-[420px] snap-center"
                                        animate={{
                                            scale: isActive ? 1.05 : 0.92,
                                            opacity: isActive ? 1 : 0.4,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                            ease: "easeInOut"
                                        }}
                                        onClick={() => handleCardClick(index)}
                                    >
                                        <div
                                            className="group relative p-8 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 transition-all duration-500 flex flex-col h-full cursor-pointer"
                                            style={{
                                                boxShadow: isActive
                                                    ? '0 25px 50px -12px rgba(6, 182, 212, 0.15)'
                                                    : 'none'
                                            }}
                                        >
                                            <div className={`active-border absolute inset-0 rounded-2xl border transition-colors duration-500 pointer-events-none ${isActive ? 'border-primary/30' : 'border-transparent'
                                                }`} />

                                            {/* Icon with advanced glow */}
                                            <div className={`relative w-14 h-14 rounded-xl ${feature.iconBg} flex items-center justify-center mb-5 transition-transform duration-500 ${isActive ? 'scale-110' : 'scale-100'
                                                }`}>
                                                <div className={`absolute inset-0 rounded-xl transition-opacity duration-500 blur-xl ${feature.glowColor} ${isActive ? 'opacity-100' : 'opacity-0'
                                                    }`} />
                                                <div className="relative z-10">
                                                    {feature.icon}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <h3 className={`text-xl font-bold mb-3 transition-colors duration-500 ${isActive ? 'text-primary' : 'text-white'
                                                }`}>
                                                {feature.title}
                                            </h3>
                                            <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                                                {feature.description}
                                            </p>

                                            {/* Metric badge */}
                                            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold mb-4 self-start transition-all duration-500 ${isActive
                                                ? 'bg-primary/10 border-primary/20 text-primary'
                                                : 'bg-slate-800/50 border-slate-700/50 text-slate-500'
                                                }`}>
                                                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${isActive ? 'bg-primary animate-pulse' : 'bg-slate-600'
                                                    }`} />
                                                {feature.metric}
                                            </div>

                                            {/* Extra info line - shows on active */}
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{
                                                    opacity: isActive ? 1 : 0,
                                                    height: isActive ? "auto" : 0
                                                }}
                                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pt-4 border-t border-slate-700/50">
                                                    <p className="text-slate-500 text-xs leading-relaxed italic">
                                                        ✓ {feature.extraLine}
                                                    </p>
                                                </div>
                                            </motion.div>

                                            {/* Hover glow effect */}
                                            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-cyan-500/5 transition-opacity duration-500 pointer-events-none ${isActive ? 'opacity-100' : 'opacity-0'
                                                }`} />

                                            {/* Border glow on active */}
                                            <div className={`absolute inset-0 rounded-2xl border transition-colors duration-500 pointer-events-none ${isActive ? 'border-primary/30' : 'border-transparent'
                                                }`} />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Pagination Dots + Arrow */}
                        <div className="flex justify-center items-center gap-4 mt-8">
                            <div className="flex items-center gap-2">
                                {features.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => scrollToCard(index)}
                                        className="group relative p-2 focus:outline-none"
                                        aria-label={`Go to slide ${index + 1}`}
                                    >
                                        <motion.div
                                            className="relative rounded-full transition-all duration-500"
                                            animate={{
                                                width: index === activeIndex ? 32 : 8,
                                                height: 8,
                                                backgroundColor: index === activeIndex
                                                    ? 'rgb(6 182 212)'
                                                    : 'rgb(71 85 105 / 0.5)'
                                            }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}
                                        >
                                            {index === activeIndex && (
                                                <motion.div
                                                    className="absolute inset-0 rounded-full bg-primary/50 blur-md"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                />
                                            )}
                                        </motion.div>
                                    </button>
                                ))}
                            </div>

                            {/* Right Arrow Button */}
                            <motion.button
                                onClick={handleNext}
                                className="group relative w-8 h-8 rounded-full bg-slate-800/50 border border-slate-700/50 flex items-center justify-center hover:bg-slate-700/50 hover:border-primary/30 transition-all duration-300 focus:outline-none"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label="Next slide"
                            >
                                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors duration-300" />
                                <motion.div
                                    className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    initial={{ scale: 0.8 }}
                                    whileHover={{ scale: 1 }}
                                />
                            </motion.button>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom supporting text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-12"
                >
                    <p className="text-slate-500 text-sm">
                        All features work together as a unified system — not isolated tools
                    </p>
                </motion.div>
            </div>
        </section>
    );
}