"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { BookDemoModal } from '@/components/common/BookDemoModal';
import { CheckCircle, Clock, Zap, Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Data Structure for Scalability
interface ProductButton {
    label: string;
    href?: string;
    action?: 'demo' | string; // identifying action types
    variant: 'primary' | 'secondary';
    disabled?: boolean;
}

interface Product {
    title: string;
    description: string;
    outcome: string; // New field for outcome micro copy
    bestFor: string; // New field for best-for tag
    badge?: string;
    buttons: ProductButton[];
}

const PRODUCTS: Product[] = [
    {
        title: "Leads Engine",
        description: "Verified, ready-to-use business leads by industry & city.",
        outcome: "Start outreach in minutes, not weeks.",
        bestFor: "Best for agencies & local businesses",
        buttons: [
            { label: "View Leads", href: "/leads", variant: "primary" },
            { label: "View Plans", href: "/leads#pricing", variant: "secondary" }
        ]
    },
    {
        title: "WhatsApp AI Bot",
        description: "24/7 AI receptionist for replies, booking & qualification.",
        outcome: "Never miss a lead — replies go out instantly.",
        bestFor: "Best for clinics & service businesses",
        badge: "Most Popular",
        buttons: [
            { label: "View WhatsApp Bot", href: "/bot", variant: "primary" },
            { label: "Watch Live Demo", action: "demo", variant: "secondary" }
        ]
    },
    {
        title: "Courses",
        description: "Curated automation & growth courses (partner-led learning).",
        outcome: "Learn systems that replace manual work.",
        bestFor: "Best for founders & freelancers",
        badge: "Coming Soon",
        buttons: [
            { label: "Explore Courses", href: "/courses", variant: "primary" },
            { label: "Coming Soon", href: "#", variant: "secondary", disabled: true }
        ]
    }
    // FUTURE PRODUCTS: Add CRM, Analytics, API Access here.
];

export default function ProductsPage() {
    const [isDemoOpen, setIsDemoOpen] = useState(false);

    const handleAction = (action?: string) => {
        if (action === 'demo') {
            setIsDemoOpen(true);
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-20 bg-background container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
                        Our Products
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Everything you need to automate growth — from leads to conversations
                    </p>
                </motion.div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                {PRODUCTS.map((product, index) => (
                    <div
                        key={index}
                        className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-colors flex flex-col h-full relative overflow-hidden"
                    >
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-bold font-display text-white">
                                {product.title}
                            </h3>
                            {product.badge && (
                                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/20">
                                    {product.badge}
                                </span>
                            )}
                        </div>
                        <div className="mb-6 flex-grow">
                            <p className="text-slate-300 font-medium mb-2">
                                {product.description}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {product.outcome}
                            </p>
                        </div>

                        <div className="mt-auto space-y-4">
                            <div className="flex gap-3">
                                {product.buttons.map((btn, i) => (
                                    btn.action ? (
                                        <button
                                            key={i}
                                            onClick={() => handleAction(btn.action)}
                                            disabled={btn.disabled}
                                            className={`flex-1 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${btn.disabled ? 'opacity-50 cursor-not-allowed' : ''
                                                } ${btn.variant === 'primary'
                                                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                                    : 'border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20'
                                                }`}
                                        >
                                            {btn.label}
                                        </button>
                                    ) : (
                                        <Link
                                            key={i}
                                            href={btn.href || '#'}
                                            aria-disabled={btn.disabled}
                                            className={`flex-1 h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-all ${btn.disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
                                                } ${btn.variant === 'primary'
                                                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                                                    : 'border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20'
                                                }`}
                                        >
                                            {btn.label}
                                        </Link>
                                    )
                                ))}
                            </div>
                            <div className="pt-4 border-t border-white/5 text-center">
                                <span className="text-xs text-muted-foreground bg-white/5 px-3 py-1 rounded-full">
                                    {product.bestFor}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Trust Strip */}
            <div className="border-t border-white/10 py-12 mb-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="flex flex-col items-center text-center gap-2">
                        <CheckCircle className="w-6 h-6 text-primary" />
                        <span className="text-sm font-medium text-slate-300">Verified Data</span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                        <Clock className="w-6 h-6 text-primary" />
                        <span className="text-sm font-medium text-slate-300">24h Delivery</span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                        <Zap className="w-6 h-6 text-primary" />
                        <span className="text-sm font-medium text-slate-300">AI-Powered Systems</span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                        <Shield className="w-6 h-6 text-primary" />
                        <span className="text-sm font-medium text-slate-300">Secure Payments</span>
                    </div>
                </div>
            </div>

            {/* Bottom Soft CTA */}
            <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-white mb-6">
                    Not sure which product fits your business?
                </h2>
                <div className="flex justify-center">
                    <Button
                        size="lg"
                        onClick={() => setIsDemoOpen(true)}
                        className="h-12 px-8 text-base shadow-lg shadow-primary/20"
                    >
                        Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                </div>
            </div>

            <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
        </div>
    );
}
