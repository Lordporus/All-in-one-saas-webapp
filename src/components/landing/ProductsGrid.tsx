"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { BookDemoModal } from '@/components/common/BookDemoModal';
import { CheckCircle, Clock, Zap, Shield, ArrowRight, Sparkles, TrendingUp, BookOpen, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Data Structure for Scalability
interface ProductButton {
    label: string;
    href?: string;
    action?: 'demo' | string;
    variant: 'primary' | 'secondary';
    disabled?: boolean;
}

interface Product {
    title: string;
    description: string;
    outcome: string;
    bestFor: string;
    badge?: string;
    buttons: ProductButton[];
    icon: any;
    stats: { label: string; value: string }[];
    gradient: string;
}

const PRODUCTS: Product[] = [
    {
        title: "Leads Engine",
        description: "Verified, ready-to-use business leads by industry & city.",
        outcome: "Start outreach in minutes, not weeks.",
        bestFor: "Agencies & Local Businesses",
        icon: TrendingUp,
        stats: [
            { label: "Verified Leads", value: "95%" },
            { label: "Delivery Time", value: "<24hrs" }
        ],
        gradient: "from-blue-500/10 via-cyan-500/10 to-blue-500/10",
        buttons: [
            { label: "View Leads", href: "/leads", variant: "primary" },
            { label: "View Plans", href: "/leads#pricing", variant: "secondary" }
        ]
    },
    {
        title: "WhatsApp AI Bot",
        description: "24/7 AI receptionist for replies, booking & qualification.",
        outcome: "Never miss a lead — replies go out instantly.",
        bestFor: "Clinics & Service Businesses",
        badge: "Most Popular",
        icon: MessageCircle,
        stats: [
            { label: "Response Time", value: "<10s" },
            { label: "Uptime", value: "24/7" }
        ],
        gradient: "from-primary/20 via-cyan-500/20 to-primary/20",
        buttons: [
            { label: "Activate AI Agent →", href: "/bot", variant: "primary" },
            { label: "Watch Live Demo", action: "demo", variant: "secondary" }
        ]
    },
    {
        title: "Courses",
        description: "Curated automation & growth courses (partner-led learning).",
        outcome: "Learn systems that replace manual work.",
        bestFor: "Founders & Freelancers",
        badge: "Coming Soon",
        icon: BookOpen,
        stats: [
            { label: "Access", value: "Lifetime" },
            { label: "Projects", value: "Real-world" }
        ],
        gradient: "from-purple-500/10 via-pink-500/10 to-purple-500/10",
        buttons: [
            { label: "Explore Courses", href: "/courses", variant: "primary" },
            { label: "Coming Soon", href: "#", variant: "secondary", disabled: true }
        ]
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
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

export function ProductsGrid() {
    const [isDemoOpen, setIsDemoOpen] = useState(false);

    const handleAction = (action?: string) => {
        if (action === 'demo') {
            setIsDemoOpen(true);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="pt-32 pb-16 container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            <span>Everything you need to automate growth</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-6 leading-tight">
                            Choose Your<br />Growth Solution
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            From verified leads to AI-powered conversations — pick the perfect tool for your business stage
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="container mx-auto px-4 pb-20">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
                >
                    {PRODUCTS.map((product, index) => {
                        const Icon = product.icon;
                        const isPrimary = product.badge === "Most Popular";

                        return (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className={`group relative rounded-2xl border overflow-hidden transition-all duration-500 flex flex-col ${isPrimary
                                    ? 'border-primary/40 bg-gradient-to-br from-white/[0.08] to-white/[0.04] lg:scale-105 hover:scale-110 shadow-xl shadow-primary/10'
                                    : 'border-white/10 bg-white/[0.03] hover:border-primary/30 hover:scale-[1.03]'
                                    } hover:shadow-2xl hover:-translate-y-1`}
                            >
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10 p-8 flex flex-col h-full">
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-6">
                                        <div className={`p-3 rounded-xl ${isPrimary ? 'bg-primary/20' : 'bg-white/10'
                                            } group-hover:scale-110 transition-transform duration-300`}>
                                            <Icon className={`w-6 h-6 ${isPrimary ? 'text-primary' : 'text-slate-300'
                                                }`} />
                                        </div>
                                        {product.badge && (
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${isPrimary
                                                ? 'bg-primary/20 text-primary border-primary/30'
                                                : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                                                }`}>
                                                {product.badge}
                                            </span>
                                        )}
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                                        {product.title}
                                    </h3>
                                    <p className="text-slate-300 mb-2 leading-relaxed">
                                        {product.description}
                                    </p>
                                    <p className="text-sm text-muted-foreground/80 italic mb-6">
                                        {product.outcome}
                                    </p>

                                    {/* Stats Pills */}
                                    <div className="flex gap-2 mb-6">
                                        {product.stats.map((stat, i) => (
                                            <div
                                                key={i}
                                                className={`flex-1 px-3 py-2 rounded-lg border text-center ${isPrimary
                                                    ? 'bg-primary/10 border-primary/20'
                                                    : 'bg-white/5 border-white/10'
                                                    } group-hover:bg-white/10 group-hover:border-white/20 transition-colors duration-300`}
                                            >
                                                <div className="text-xs text-muted-foreground mb-0.5">
                                                    {stat.label}
                                                </div>
                                                <div className={`text-base font-bold ${isPrimary ? 'text-primary' : 'text-white'
                                                    }`}>
                                                    {stat.value}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Best For Tag */}
                                    <div className="mb-6 pb-6 border-b border-white/5">
                                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                                            <CheckCircle className="w-3.5 h-3.5 text-primary" />
                                            Best for {product.bestFor}
                                        </span>
                                    </div>

                                    {/* CTAs */}
                                    <div className="mt-auto space-y-3">
                                        {product.buttons.map((btn, i) => (
                                            btn.action ? (
                                                <button
                                                    key={i}
                                                    onClick={() => handleAction(btn.action)}
                                                    disabled={btn.disabled}
                                                    className={`w-full h-11 rounded-lg flex items-center justify-center text-sm font-semibold transition-all duration-300 ${btn.disabled ? 'opacity-50 cursor-not-allowed' : ''
                                                        } ${btn.variant === 'primary'
                                                            ? `${isPrimary ? 'bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20' : 'bg-white/10 hover:bg-white/20'} text-white`
                                                            : 'border border-white/20 bg-transparent text-slate-300 hover:bg-white/5 hover:border-white/30 hover:text-white'
                                                        }`}
                                                >
                                                    {btn.label}
                                                </button>
                                            ) : (
                                                <Link
                                                    key={i}
                                                    href={btn.href || '#'}
                                                    className={`w-full h-11 rounded-lg flex items-center justify-center text-sm font-semibold transition-all duration-300 ${btn.disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
                                                        } ${btn.variant === 'primary'
                                                            ? `${isPrimary ? 'bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20' : 'bg-white/10 hover:bg-white/20'} text-white group/btn`
                                                            : 'border border-white/20 bg-transparent text-slate-300 hover:bg-white/5 hover:border-white/30 hover:text-white'
                                                        }`}
                                                >
                                                    <span className="flex items-center gap-2">
                                                        {btn.label}
                                                        {btn.variant === 'primary' && !btn.label.includes('→') && (
                                                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                                        )}
                                                    </span>
                                                </Link>
                                            )
                                        ))}
                                    </div>
                                </div>

                                {/* Hover border glow */}
                                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border-2 border-primary/20" />
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>

            {/* Trust Strip */}
            <div className="border-y border-white/10 bg-white/[0.02] py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                        {[
                            { icon: CheckCircle, label: "95% Verified Data" },
                            { icon: Clock, label: "24h Delivery" },
                            { icon: Zap, label: "AI-Powered Systems" },
                            { icon: Shield, label: "Secure Payments" }
                        ].map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <div key={i} className="flex flex-col items-center text-center gap-3 group">
                                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                                        <Icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                                        {item.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom CTA - Conversion Block */}
            <div className="py-20 relative overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan-500/10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.1),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(6,182,212,0.1),transparent_50%)]" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="mb-8">
                                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                                    Not sure which solution<br />fits your business?
                                </h2>
                                <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                                    Book a free 15-minute demo. We'll help you choose the right tool and show you how it works.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <Button
                                    size="lg"
                                    onClick={() => setIsDemoOpen(true)}
                                    className="h-14 px-8 text-base font-semibold shadow-2xl shadow-primary/30 hover:shadow-primary/40 transition-shadow duration-300 group"
                                >
                                    <span className="flex items-center gap-2">
                                        Book a Free Demo
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </Button>
                                <Link
                                    href="/products"
                                    className="h-14 px-8 rounded-lg flex items-center justify-center text-base font-semibold border border-white/20 bg-transparent text-white hover:bg-white/5 hover:border-white/30 transition-all duration-300"
                                >
                                    Compare Products
                                </Link>
                            </div>

                            <div className="mt-8 text-sm text-muted-foreground">
                                <span className="inline-flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-primary" />
                                    No credit card required • 5-minute setup
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
        </div>
    );
}