"use client";

import { useState } from "react";

export function IndustriesServed() {
    const industries = [
        { name: "Healthcare", description: "Automate patient inquiry follow-ups + booking" },
        { name: "Real Estate", description: "AI qualifies buyers and books site visits" },
        { name: "Clinics", description: "Schedule appointments and send reminders automatically" },
        { name: "Coaches", description: "Convert leads into booked discovery calls" },
        { name: "Local Services", description: "Instant quotes and automated scheduling" },
        { name: "Agencies", description: "Deliver verified leads + booked calls automatically" },
        { name: "E-commerce", description: "Recover abandoned carts and upsell customers" },
        { name: "Education", description: "Enroll students and manage course inquiries" }
    ];

    const [activeIndustry, setActiveIndustry] = useState("Agencies");

    const activeDescription = industries.find(i => i.name === activeIndustry)?.description || "";

    return (
        <section className="py-16 border-t border-white/5 bg-background">
            <div className="container mx-auto px-4">
                {/* Industries Section */}
                <div className="text-center mb-16">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">
                        TRUSTED BY BUSINESSES IN
                    </p>

                    <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-6">
                        {industries.map((industry) => (
                            <button
                                key={industry.name}
                                onClick={() => setActiveIndustry(industry.name)}
                                className={`px-6 py-2 rounded-full border text-sm md:text-base font-medium transition-all ${activeIndustry === industry.name
                                    ? "bg-primary/10 border-primary text-primary shadow-lg shadow-primary/20"
                                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white hover:border-primary/30"
                                    }`}
                            >
                                {industry.name}
                            </button>
                        ))}
                    </div>

                    <div className="min-h-[2rem] flex items-center justify-center">
                        <p className="text-slate-200 text-base md:text-lg font-medium max-w-2xl transition-opacity duration-300">
                            {activeDescription}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}