import { Button } from "@/components/ui/Button";
import { Check, Star, ArrowRight, Zap, Target, TrendingUp, Users, Award, ShieldCheck, PlayCircle, BarChart, Rocket, Monitor } from "lucide-react";

export default function AffiliateCoursesPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">

            {/* 1. HERO SECTION */}
            <section className="pt-32 pb-20 container mx-auto px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold font-display text-slate-900 dark:text-white mb-6 leading-tight">
                        Curated Courses for <br className="hidden md:block" />
                        <span className="text-primary">Automation, AI & Growth</span>
                    </h1>
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Learn from proven creators. Build automated systems. Create recurring income.
                    </p>
                    <div className="flex flex-col items-center gap-4">
                        <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-xl shadow-primary/20">
                            Browse Courses
                        </Button>
                        <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            100% online • No setup • Learn at your own pace
                        </p>
                    </div>
                </div>
            </section>

            {/* 2. TRUST BAR - INFINITE MARQUEE */}
            <section className="py-8 border-y border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/5 overflow-hidden">
                <div className="container mx-auto px-4">
                    <p className="text-center text-sm font-semibold text-muted-foreground mb-6 uppercase tracking-wider">Trusted by builders from</p>
                    <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
                        <div className="flex animate-marquee-slow hover:pause-marquee gap-8 md:gap-16 pr-8 md:pr-16">
                            {["Startups", "Agencies", "Freelancers", "SaaS Founders", "Automation Engineers"].map((label) => (
                                <div key={`${label}-1`} className="flex items-center gap-2 text-lg font-bold font-display text-slate-700 dark:text-slate-300 opacity-70 grayscale flex-shrink-0">
                                    <ShieldCheck className="w-5 h-5 text-primary" />
                                    <span className="whitespace-nowrap">{label}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex animate-marquee-slow hover:pause-marquee gap-8 md:gap-16 pr-8 md:pr-16" aria-hidden="true">
                            {["Startups", "Agencies", "Freelancers", "SaaS Founders", "Automation Engineers"].map((label) => (
                                <div key={`${label}-2`} className="flex items-center gap-2 text-lg font-bold font-display text-slate-700 dark:text-slate-300 opacity-70 grayscale flex-shrink-0">
                                    <ShieldCheck className="w-5 h-5 text-primary" />
                                    <span className="whitespace-nowrap">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. WHY LEARN WITH US */}
            <section className="py-24 container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div className="p-8 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 hover:border-primary/20 transition-colors">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                            <Award className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Curated by Practitioners</h3>
                        <p className="text-muted-foreground">We only recommend courses from creators who actually build and run automated systems.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 hover:border-primary/20 transition-colors">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                            <Target className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Actionable Learning</h3>
                        <p className="text-muted-foreground">No theory-only content. Real tools, real workflows, real results.</p>
                    </div>
                    <div className="p-8 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 hover:border-primary/20 transition-colors">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-500/10 rounded-2xl flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">Passive Income Friendly</h3>
                        <p className="text-muted-foreground">Learn skills that directly translate into recurring revenue.</p>
                    </div>
                </div>
            </section>

            {/* 4. COURSE CATEGORIES */}
            <section className="py-20 container mx-auto px-4 space-y-24">
                <CategorySection
                    title="Automation & No-Code"
                    tagline="Build zero-human systems"
                    icon={<Zap className="w-6 h-6 text-orange-500" />}
                    courses={[
                        { title: "n8n Automation Mastery", creator: "AutoHustle Academy", sub: "n8n Automation" },
                        { title: "Make.com Advanced Workflows", creator: "NoCode Ninjas", sub: "Make.com" },
                        { title: "Zapier for Enterprise", creator: "SaaS Ops", sub: "Zapier" },
                        { title: "Automate Your Life", creator: "Productivity Pro", sub: "General" },
                    ]}
                />

                <CategorySection
                    title="AI & Chatbots"
                    tagline="Learn how to build AI workers"
                    icon={<Monitor className="w-6 h-6 text-blue-500" />}
                    courses={[
                        { title: "WhatsApp Bot Builder", creator: "Chat Marketing", sub: "WhatsApp Bots" },
                        { title: "AI Agents Architecture", creator: "Future Tech", sub: "AI Agents" },
                        { title: "GPT-4 Automation", creator: "Prompt Engineering", sub: "GPT Automation" },
                        { title: "Customer Support AI", creator: "Service Scale", sub: "Support Bots" },
                    ]}
                />

                <CategorySection
                    title="Lead Generation & Growth"
                    tagline="Turn traffic into paying clients"
                    icon={<BarChart className="w-6 h-6 text-green-500" />}
                    courses={[
                        { title: "Cold Outreach Masterclass", creator: "Sales Machine", sub: "Cold Outreach" },
                        { title: "WhatsApp Marketing 101", creator: "Direct Message", sub: "WhatsApp Marketing" },
                        { title: "Automated Lead Gen", creator: "Funnel Hacker", sub: "Lead Automation" },
                        { title: "LinkedIn Growth Systems", creator: "Social Selling", sub: "LinkedIn" },
                    ]}
                />

                <CategorySection
                    title="SaaS & Online Business"
                    tagline="Turn skills into scalable products"
                    icon={<Rocket className="w-6 h-6 text-purple-500" />}
                    courses={[
                        { title: "Micro-SaaS Bootcamp", creator: "Indie Hacker", sub: "Mini-SaaS" },
                        { title: "High-Converting Landers", creator: "Design Joy", sub: "Landing Pages" },
                        { title: "Funnel Architecture", creator: "Click Flows", sub: "Funnels" },
                        { title: "Subscription Modeling", creator: "Revenue Ops", sub: "Business Models" },
                    ]}
                />
            </section>

            {/* 5. HOW IT WORKS */}
            <section className="py-24 bg-slate-50 dark:bg-white/5 border-y border-slate-100 dark:border-white/5">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold font-display mb-16 text-slate-900 dark:text-white">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            { step: "1", title: "Browse Courses", desc: "Explore topics from automation to AI" },
                            { step: "2", title: "Start Learning", desc: "Click through to the course platform" },
                            { step: "3", title: "Build & Earn", desc: "Apply skills to real projects" }
                        ].map((item) => (
                            <div key={item.step} className="p-8 rounded-2xl bg-white dark:bg-background border border-slate-100 dark:border-white/10">
                                <div className="w-12 h-12 bg-primary/10 text-primary font-bold rounded-full flex items-center justify-center text-2xl mb-6 mx-auto">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. CREDIBILITY QUOTES */}
            <section className="py-24 container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {[
                        {
                            quote: "These courses helped me automate my first client pipeline in 30 days.",
                            rating: 4,
                            image: "/images/testimonials/avatar-1.png",
                            role: "Automation Builder"
                        },
                        {
                            quote: "I built my first AI chatbot after completing just one recommended course.",
                            rating: 5,
                            image: "/images/testimonials/avatar-2.png",
                            role: "AI Developer"
                        },
                        {
                            quote: "Solid courses, helped me automate my pipeline effectively.",
                            rating: 4,
                            image: "/images/testimonials/avatar-3.png",
                            role: "Agency Owner"
                        }
                    ].map((review, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 relative">
                            <div className="flex gap-1 mb-6">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>
                            <p className="text-lg font-medium text-slate-900 dark:text-white leading-relaxed mb-6">"{review.quote}"</p>
                            <div className="flex items-center gap-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={review.image}
                                    alt="Verified Student"
                                    className="w-10 h-10 rounded-full object-cover bg-slate-200 dark:bg-slate-700"
                                />
                                <div className="text-sm">
                                    <p className="font-bold text-slate-900 dark:text-white">Verified Student</p>
                                    <p className="text-muted-foreground">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. FINAL CTA */}
            <section className="py-24 text-center container mx-auto px-4">
                <div className="max-w-3xl mx-auto p-12 rounded-[3rem] bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl shadow-slate-900/20 relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-bold font-display mb-8">
                            Start learning today.<br />
                            Build automated income tomorrow.
                        </h2>
                        <Button size="lg" className="h-16 px-12 text-xl bg-white text-slate-900 hover:bg-slate-100 hover:text-primary">
                            Explore All Courses
                        </Button>
                    </div>
                    {/* Decorative Background */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
                </div>
            </section>
        </div>
    );
}

// Sub-component for Categories
function CategorySection({ title, tagline, icon, courses }: { title: string, tagline: string, icon: React.ReactNode, courses: any[] }) {
    return (
        <div>
            <div className="flex items-end justify-between mb-8 px-2">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-slate-100 dark:bg-white/10 rounded-lg">{icon}</div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h2>
                    </div>
                    <p className="text-muted-foreground">{tagline}</p>
                </div>
                <Button variant="ghost" className="hidden md:flex gap-2">
                    View All <ArrowRight className="w-4 h-4" />
                </Button>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide snap-x">
                {courses.map((course, i) => (
                    <div key={i} className="min-w-[280px] md:min-w-[320px] bg-background border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all group snap-start">
                        {/* Thumbnail Placeholder */}
                        <div className="h-40 bg-slate-100 dark:bg-slate-800 relative group-hover:scale-105 transition-transform duration-500">
                            <div className="absolute inset-0 flex items-center justify-center text-slate-300 dark:text-slate-600">
                                <PlayCircle className="w-12 h-12 opacity-50" />
                            </div>
                            <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded text-primary uppercase tracking-wider border border-primary/20">
                                Affiliate Recommended
                            </div>
                        </div>

                        <div className="p-5">
                            <p className="text-xs font-semibold text-primary mb-2">{course.sub}</p>
                            <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white leading-tight group-hover:text-primary transition-colors">
                                {course.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4">by {course.creator}</p>
                            <Button className="w-full bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white hover:bg-primary hover:text-white border-0">
                                View Course
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}