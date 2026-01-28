"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Check, ShieldCheck, Download, FileText, ArrowRight, X, Loader2 } from "lucide-react";
import { FilterBar } from "@/components/leads/FilterBar";
import { PricingCard } from "@/components/leads/PricingCard";
import { supabase } from "@/lib/supabaseClient";

export default function LeadsPage() {
    const [selectedPlan, setSelectedPlan] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        industry: "",
        city: "",
        businessName: ""
    });

    const plans = [
        {
            title: "Starter",
            count: "100 Leads",
            price: "₹499",
            period: "/one-time",
            badge: "Best for Beginners",
            features: [
                "100 verified local business leads",
                "1 category + 1 city",
                "Name, phone, business name",
                "Clean CSV download"
            ],
            quote: "Perfect to test your market.",
            cta: "Buy Starter",
            popular: false
        },
        {
            title: "Growth",
            count: "500 Leads",
            price: "₹1,499",
            period: "/one-time",
            badge: "MOST POPULAR",
            features: [
                "500 verified leads",
                "1 category + up to 3 cities",
                "Phone + email enrichment",
                "Filtered & deduplicated list"
            ],
            quote: "Scale your outreach intelligently.",
            cta: "Buy Growth",
            popular: true
        },
        {
            title: "Scale",
            count: "1000 Leads",
            price: "₹2,499",
            period: "/one-time",
            badge: null,
            features: [
                "1000 verified leads",
                "1 category + unlimited cities",
                "Fully enriched dataset",
                "Ready for bulk outreach"
            ],
            quote: "Built for agencies and sales teams.",
            cta: "Buy Scale",
            popular: false
        }
    ];

    const handlePlanSelect = (plan: any) => {
        setSelectedPlan(plan);
        setIsModalOpen(true);
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // ✅ Save order to Supabase
            const { error } = await supabase.from('orders').insert([
                {
                    plan_title: selectedPlan.title,
                    plan_price: selectedPlan.price,
                    customer_name: formData.name,
                    customer_email: formData.email,
                    customer_phone: formData.phone,
                    industry: formData.industry,
                    city: formData.city,
                    business_name: formData.businessName,
                }
            ]);

            if (error) {
                console.error('Order insertion failed:', error);
                alert('Failed to process order. Please try again.');
                setIsSubmitting(false);
                return;
            }

            setIsSubmitting(false);
            setIsModalOpen(false);
            alert(`Order for ${selectedPlan.title} Received. We will contact you shortly.`);
            setFormData({ name: "", phone: "", email: "", industry: "", city: "", businessName: "" });
        } catch (err: any) {
            console.error('Unexpected error:', err);
            alert('An unexpected error occurred. Please try again.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* HERO SECTION */}
            <section className="pt-32 pb-20 container mx-auto px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-slate-900 dark:text-white mb-6 leading-tight">
                        Get Ready-to-Contact <br className="hidden md:block" />
                        <span className="text-primary">Local Business Leads</span> — Instantly
                    </h1>

                    {/* Filter Panel Shell */}
                    <FilterBar />

                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Choose your category, choose your city, and receive verified business leads without scraping, guessing, or manual research.
                    </p>
                    <Link href="#pricing">
                        <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-xl shadow-primary/20">
                            Get Your Leads Now
                        </Button>
                    </Link>
                </div>
            </section>

            {/* PRICING SECTION */}
            <section id="pricing" className="py-12 container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan) => (
                        <PricingCard
                            key={plan.title}
                            name={plan.title + " — " + plan.count}
                            description={plan.price}
                            price={plan.period}
                            popular={plan.popular}
                            features={plan.features}
                            onSelect={() => handlePlanSelect(plan)}
                        />
                    ))}
                </div>
            </section>

            {/* TRUST SECTION */}
            <section className="py-16 container mx-auto px-4">
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 max-w-5xl mx-auto border-t border-slate-100 dark:border-white/5 pt-16">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 dark:bg-green-500/10 rounded-full text-green-600 dark:text-green-400">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                            <h4 className="font-bold text-slate-900 dark:text-white">Verified Data</h4>
                            <p className="text-xs text-muted-foreground">Manually validated structure</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-500/10 rounded-full text-blue-600 dark:text-blue-400">
                            <Download className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                            <h4 className="font-bold text-slate-900 dark:text-white">Instant Delivery</h4>
                            <p className="text-xs text-muted-foreground">Download immediately</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-500/10 rounded-full text-purple-600 dark:text-purple-400">
                            <FileText className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                            <h4 className="font-bold text-slate-900 dark:text-white">Clean Format</h4>
                            <p className="text-xs text-muted-foreground">CSV for CRM/WhatsApp</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER CTA BANNER */}
            <section className="py-12 container mx-auto px-4">
                <div className="rounded-[2rem] bg-slate-900 text-white p-12 text-center shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-2xl md:text-3xl font-bold font-display mb-8 max-w-2xl mx-auto leading-tight">
                            Stop wasting time on manual scraping.<br />
                            Start reaching real businesses today.
                        </h2>
                        <Link href="#pricing">
                            <Button size="lg" className="h-14 px-10 text-lg bg-white text-slate-900 hover:bg-slate-100 hover:text-primary border-0">
                                Get Leads Now <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                    {/* Subtle Glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
                </div>
            </section>

            {/* PLAN SELECTION MODAL */}
            {isModalOpen && selectedPlan && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl w-full max-w-md shadow-2xl relative animate-in zoom-in-95 duration-200 flex flex-col max-h-[75vh]">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Fixed Header */}
                        <div className="p-6 pb-2 flex-none border-b border-transparent">
                            <h3 className="text-xl font-bold text-foreground">Complete Your Purchase</h3>
                            <p className="text-sm text-muted-foreground mt-1">You selected: <span className="font-semibold text-primary">{selectedPlan.title}</span> ({selectedPlan.price})</p>
                        </div>

                        {/* Scrollable Form Body */}
                        <div className="p-6 pt-2 overflow-y-auto flex-1 custom-scrollbar">
                            <form id="leads-checkout-form" onSubmit={handleFormSubmit} className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-foreground">Name <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        placeholder="Your full name"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-foreground">Phone <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        type="tel"
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        placeholder="+91 9XXXXXXXXX"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-foreground">Email <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        type="email"
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        placeholder="your@email.com"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-foreground">Industry <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        placeholder="Select or type your industry"
                                        value={formData.industry}
                                        onChange={e => setFormData({ ...formData, industry: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-foreground">City <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        placeholder="Select or type your city"
                                        value={formData.city}
                                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-foreground">Business Name <span className="text-muted-foreground text-xs">(Optional)</span></label>
                                    <input
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        placeholder="Your business name (optional)"
                                        value={formData.businessName}
                                        onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                                    />
                                </div>
                            </form>
                        </div>

                        {/* Fixed Footer */}
                        <div className="p-6 pt-2 flex-none border-t border-transparent">
                            <Button
                                type="submit"
                                form="leads-checkout-form"
                                disabled={isSubmitting}
                                className="w-full h-12 text-base font-bold shadow-lg shadow-primary/25"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    "Proceed to Payment"
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
