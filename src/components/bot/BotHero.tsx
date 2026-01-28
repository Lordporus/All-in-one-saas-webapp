"use client";
import { Button } from "@/components/ui/Button";
import { Check, MessageCircle, ArrowRight, Zap, Calendar, Users, TrendingUp, Clock, Target, CheckCircle, Sparkles } from "lucide-react";

export function BotHero() {
    return (
        <div className="min-h-screen bg-background">
            {/* HERO SECTION */}
            <section className="pt-32 pb-16 container mx-auto px-4">
                <div className="text-center max-w-5xl mx-auto">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>AI-Powered WhatsApp Automation</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-6 leading-tight">
                        Your AI WhatsApp<br />Receptionist Never Sleeps
                    </h1>

                    {/* Subtext */}
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Qualify leads, book appointments, and handle customer queries 24/7. All on autopilot.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <Button size="lg" className="h-14 px-8 text-lg shadow-2xl shadow-primary/30 group">
                            <span className="flex items-center gap-2">
                                Activate AI Agent
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </Button>
                        <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 hover:bg-white/5">
                            See Live Demo
                        </Button>
                    </div>

                    {/* Quick Value Props */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-16">
                        {[
                            { icon: Zap, label: "Replies in <10s" },
                            { icon: Clock, label: "24/7 Uptime" },
                            { icon: Calendar, label: "Auto Booking" },
                            { icon: TrendingUp, label: "Saves 40+ hrs/week" }
                        ].map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-colors">
                                    <Icon className="w-5 h-5 text-primary" />
                                    <span className="text-sm font-medium text-slate-300">{item.label}</span>
                                </div>
                            );
                        })}
                    </div>


                </div>
            </section>

            {/* FEATURE FLOW PIPELINE */}
            <section className="py-20 border-y border-white/10 bg-white/[0.02]">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            How It Works
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            From first message to booked meeting — fully automated
                        </p>
                    </div>

                    {/* Pipeline Steps */}
                    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            {
                                step: "1",
                                icon: MessageCircle,
                                title: "Lead Messages",
                                desc: "Customer sends WhatsApp inquiry",
                                color: "blue"
                            },
                            {
                                step: "2",
                                icon: Zap,
                                title: "AI Responds",
                                desc: "Instant auto-reply in <10 seconds",
                                color: "cyan"
                            },
                            {
                                step: "3",
                                icon: Target,
                                title: "Qualification",
                                desc: "AI asks questions & tags in CRM",
                                color: "purple"
                            },
                            {
                                step: "4",
                                icon: Calendar,
                                title: "Auto Booking",
                                desc: "Meeting scheduled on your calendar",
                                color: "green"
                            }
                        ].map((item, i) => {
                            const Icon = item.icon;
                            const colors = {
                                blue: "from-blue-500/20 to-cyan-500/20",
                                cyan: "from-cyan-500/20 to-teal-500/20",
                                purple: "from-purple-500/20 to-pink-500/20",
                                green: "from-green-500/20 to-emerald-500/20"
                            };

                            return (
                                <div key={i} className="relative group">
                                    <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/10">
                                        {/* Step Number Badge */}
                                        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center shadow-lg">
                                            {item.step}
                                        </div>

                                        {/* Icon */}
                                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colors[item.color as keyof typeof colors]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                            <Icon className="w-7 h-7 text-white" />
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                                    </div>

                                    {/* Arrow Connector (hidden on last item and mobile) */}
                                    {i < 3 && (
                                        <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                                            <ArrowRight className="w-6 h-6 text-primary/40" />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* KEY FEATURES GRID */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            Everything You Need
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Your complete AI receptionist toolkit
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {[
                            { title: "Instant Auto-replies", desc: "Responds to every message instantly" },
                            { title: "Smart Lead Qualification", desc: "AI asks the right questions to filter quality" },
                            { title: "Calendar Integration", desc: "Books meetings directly to Google/Outlook" },
                            { title: "CRM Tagging & Sync", desc: "Automatically updates your CRM in real-time" },
                            { title: "Custom Workflows", desc: "Train AI on your unique process" },
                            { title: "Multi-language Support", desc: "Handles conversations in 50+ languages" },
                            { title: "Analytics Dashboard", desc: "Track response times, conversions, and more" },
                            { title: "Human Handoff", desc: "Seamlessly transfer complex queries to you" }
                        ].map((feature, i) => (
                            <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-white/[0.07] transition-all group">
                                <div className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/30 transition-colors">
                                        <Check className="w-3 h-3 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white mb-1 group-hover:text-primary transition-colors">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">{feature.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TRUST METRICS BAR */}
            <section className="py-16 border-y border-white/10 bg-gradient-to-r from-primary/5 via-transparent to-cyan-500/5">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
                        {[
                            { metric: "<10s", label: "Average Response Time" },
                            { metric: "24/7", label: "Uptime Guarantee" },
                            { metric: "40+", label: "Hours Saved Per Week" },
                            { metric: "95%", label: "Lead Qualification Rate" }
                        ].map((stat, i) => (
                            <div key={i} className="group">
                                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                                    {stat.metric}
                                </div>
                                <div className="text-sm text-muted-foreground font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-transparent to-cyan-500/10 border border-primary/20 relative overflow-hidden">
                        {/* Background effects */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.15),transparent_50%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(6,182,212,0.15),transparent_50%)]" />

                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                                Ready to automate your<br />customer conversations?
                            </h2>
                            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                                Join businesses saving 40+ hours per week with AI-powered WhatsApp automation
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                                <Button size="lg" className="h-14 px-10 text-lg shadow-2xl shadow-primary/30 group">
                                    <span className="flex items-center gap-2">
                                        Activate AI Agent
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </Button>
                                <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-white/20 hover:bg-white/5">
                                    Book a Demo
                                </Button>
                            </div>

                            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="w-4 h-4 text-primary" />
                                <span>5-minute setup • No credit card required</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}