import { Button } from "@/components/ui/Button";
import { Rocket, Target, Users, Building2, Bot, MessageSquare, GraduationCap, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
            {/* Background Ambient Orb */}
            <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none opacity-40 mix-blend-screen" />

            {/* 1. Hero Header */}
            <div className="pt-32 pb-20 container mx-auto px-4 text-center max-w-4xl relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-primary mb-6">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Building the Automatic Enterprise
                </div>
                <h1 className="text-4xl md:text-6xl font-bold font-display mb-6 tracking-tight">
                    About <span className="text-primary">BuildWithPorus</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    We are building the future of automated business systems. Our mission is to empower entrepreneurs with AI tools that save time, increase revenue, and operate without human intervention.
                </p>
            </div>

            {/* 2. Mission + Vision Cards */}
            <div className="container mx-auto px-4 max-w-5xl mb-24">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Mission Card */}
                    <div className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/[0.07] transition-all hover:border-primary/20">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Target className="w-6 h-6 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                        <p className="text-slate-300 leading-relaxed">
                            To empower entrepreneurs and businesses with AI tools that save time, increase revenue, and operate without human intervention. We build systems that work so you don't have to.
                        </p>
                    </div>

                    {/* Vision Card */}
                    <div className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/[0.07] transition-all hover:border-primary/20">
                        <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Rocket className="w-6 h-6 text-purple-400" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                        <p className="text-slate-300 leading-relaxed">
                            To create a world where businesses can run on autopilot, allowing founders to focus on creativity and strategy rather than repetitive tasks. Automation is the key to scalable growth.
                        </p>
                    </div>
                </div>
            </div>

            {/* 3. Trust Metrics Row */}
            <div className="w-full bg-white/[0.02] border-y border-white/5 py-16 mb-24">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
                            <div className="text-muted-foreground font-medium flex items-center justify-center gap-2">
                                <Building2 className="w-4 h-4" /> Businesses Served
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">10+</div>
                            <div className="text-muted-foreground font-medium flex items-center justify-center gap-2">
                                <Users className="w-4 h-4" /> Industries Automated
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">24/7</div>
                            <div className="text-muted-foreground font-medium flex items-center justify-center gap-2">
                                <Bot className="w-4 h-4" /> AI Systems Running
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. What We Do (Product Pillars) */}
            <div className="container mx-auto px-4 max-w-6xl mb-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Build</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        End-to-end automation solutions for the modern enterprise.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Feature 1 */}
                    <div className="group p-6 rounded-2xl bg-background border border-white/10 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] transition-all duration-300 hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                            <MessageSquare className="w-7 h-7 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">AI Receptionist</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                            Intelligent WhatsApp agents that handle customer service, booking, and FAQs 24/7 without sleep.
                        </p>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-primary" /> Natural Language</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-primary" /> Instant Replies</li>
                        </ul>
                    </div>

                    {/* Feature 2 */}
                    <div className="group p-6 rounded-2xl bg-background border border-white/10 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] transition-all duration-300 hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                            <Users className="w-7 h-7 text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Verified Leads</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                            High-intent lead generation engines that fuel your sales pipeline with qualified prospects ready to buy.
                        </p>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-primary" /> 90% Accuracy</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-primary" /> Real-time Data</li>
                        </ul>
                    </div>

                    {/* Feature 3 */}
                    <div className="group p-6 rounded-2xl bg-background border border-white/10 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] transition-all duration-300 hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                            <GraduationCap className="w-7 h-7 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Automation Academy</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-4">
                            Expert-led courses transforming founders into automation architects using No-Code and AI tools.
                        </p>
                        <ul className="space-y-2 text-sm text-slate-500">
                            <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-primary" /> Practical Projects</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-3 h-3 text-primary" /> Community Support</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* 5. Founder/Brand Credibility Section */}
            <div className="container mx-auto px-4 max-w-4xl mb-24 text-center">
                <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/5">
                    <p className="text-xl md:text-2xl text-slate-200 font-medium leading-relaxed italic">
                        "BuildWithPorus is designed to help founders build zero-manpower businesses. We don't just provide tools; we provide the blueprint for absolute operational freedom."
                    </p>
                </div>
            </div>

            {/* 6. Final CTA Section */}
            <div className="container mx-auto px-4 pb-20">
                <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-12 text-center">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-500/10 opacity-20" />
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 font-display">
                            Ready to automate your growth?
                        </h2>
                        <p className="text-lg text-muted-foreground mb-10">
                            Join hundreds of businesses running on autopilot. Start your journey today.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/products">
                                <Button size="lg" className="w-full sm:w-auto text-base px-8 h-14">
                                    Explore Products <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                            <Link href="/book-demo">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 h-14">
                                    Book a Demo
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
