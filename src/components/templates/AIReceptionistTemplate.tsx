import { BotHero } from "@/components/bot/BotHero";
import { PricingCard } from "@/components/leads/PricingCard";
import { Zap, Calendar, Clock, MessageSquare, Brain, BarChart3 } from "lucide-react";

export function AIReceptionistTemplate() {
    return (
        <div className="min-h-screen bg-background text-white">

            {/* 1. HERO SECTION */}
            <BotHero />

            {/* 2. FEATURES SECTION */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
                        More Than Just a Chatbot
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        A fully intelligent receptionist that understands context, handles objections, and closes deals.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Feature 1 */}
                    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:border-primary/30 transition-colors">
                        <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6">
                            <MessageSquare className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Instant Replies</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Zero wait time. Engage leads the second they reach out, keeping them warm and preventing drop-offs to competitors.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:border-primary/30 transition-colors">
                        <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6">
                            <Calendar className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Smart Booking</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Syncs directly with your calendar. The AI qualifies the lead, finds a slot, and books the connection automatically.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm hover:border-primary/30 transition-colors">
                        <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6">
                            <Clock className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Always Online AI</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            24/7 coverage. While you sleep, eat, or focus on work, your AI receptionist captures and nurtures every opportunity.
                        </p>
                    </div>
                </div>
            </section>

            {/* 3. HOW IT WORKS SECTION */}
            <section className="py-24 bg-white/5 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
                            Up and Running in Minutes
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            No complex coding. Just simple setup to start automating your business.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative max-w-5xl mx-auto">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-10" />

                        {/* Step 1 */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-background border border-primary/20 rounded-full flex items-center justify-center text-3xl font-bold text-primary shadow-lg shadow-primary/10 mb-8 relative z-10">
                                1
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Connect WhatsApp</h3>
                            <p className="text-muted-foreground">
                                Scan the QR code to link your business WhatsApp number securely.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-background border border-primary/20 rounded-full flex items-center justify-center text-3xl font-bold text-primary shadow-lg shadow-primary/10 mb-8 relative z-10">
                                2
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Train the AI</h3>
                            <p className="text-muted-foreground">
                                Upload your FAQs, service list, and calendar link. The AI learns your business instantly.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-background border border-primary/20 rounded-full flex items-center justify-center text-3xl font-bold text-primary shadow-lg shadow-primary/10 mb-8 relative z-10">
                                3
                            </div>
                            <h3 className="text-2xl font-bold mb-3">Start Auto-Booking</h3>
                            <p className="text-muted-foreground">
                                Watch as leads engage, get qualified, and meetings appear on your calendar.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. PRICING SECTION */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        Scale your automation as your business grows. No hidden interaction fees.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <PricingCard
                        name="Starter"
                        description="1 Business Location"
                        price="₹2,499/mo"
                        features={[
                            "1 WhatsApp Number",
                            "Basic AI Receptionist training",
                            "Auto-Replies & FAQS",
                            "Manual Appointment Booking",
                            "Email Support",
                            "Cancel Anytime"
                        ]}
                    />
                    <PricingCard
                        name="Growth"
                        description="2 Business Locations"
                        price="₹4,999/mo"
                        popular={true}
                        features={[
                            "2 WhatsApp Numbers",
                            "Advanced AI Training (Objection Handling)",
                            "Review Aggregation",
                            "Full Calendar Sync & Auto-Booking",
                            "Priority Support",
                            "Dashboard Analytics"
                        ]}
                    />

                </div>
            </section>
        </div>
    );
}
