"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function Testimonials() {
    // All 9 testimonials with avatar seeds for consistent AI-generated faces
    const allTestimonials = [
        {
            quote: "Within two weeks, our missed leads dropped to zero.",
            author: "Dr. Rajesh Kumar",
            role: "Healthcare",
            location: "Local Clinic Owner, Mumbai",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh"
        },
        {
            quote: "We replaced our receptionist with AI and saved ₹35,000/month.",
            author: "Priya Sharma",
            role: "Real Estate",
            location: "Real Estate Broker, Pune",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya"
        },
        {
            quote: "Leads arrived clean, verified, and ready to call.",
            author: "Amit Patel",
            role: "Marketing",
            location: "Digital Agency, Delhi",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=amit"
        },
        {
            quote: "Our response time went from hours to seconds. Game changer.",
            author: "Sneha Reddy",
            role: "E-commerce",
            location: "Online Store Owner, Bangalore",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sneha"
        },
        {
            quote: "We're capturing 3x more leads than before with zero extra staff.",
            author: "Vikram Singh",
            role: "Education",
            location: "Coaching Institute, Jaipur",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=vikram"
        },
        {
            quote: "Best investment we made this year. ROI in just 3 weeks.",
            author: "Kavita Mehta",
            role: "Legal Services",
            location: "Law Firm Partner, Ahmedabad",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=kavita"
        },
        {
            quote: "Our clients love the instant responses. 5-star reviews doubled.",
            author: "Arjun Nair",
            role: "Hospitality",
            location: "Restaurant Owner, Chennai",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun"
        },
        {
            quote: "No more missed appointments. Our booking rate is now 95%.",
            author: "Deepa Joshi",
            role: "Wellness",
            location: "Spa Director, Goa",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=deepa"
        },
        {
            quote: "The AI handles inquiries better than our previous team of 3.",
            author: "Rohit Kapoor",
            role: "Automotive",
            location: "Car Dealership Manager, Chandigarh",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=rohit"
        }
    ];

    const [currentSet, setCurrentSet] = useState(0);
    const visibleTestimonials = allTestimonials.slice(currentSet * 3, currentSet * 3 + 3);

    const handleCardClick = () => {
        setCurrentSet((prev) => (prev + 1) % 3);
    };

    return (
        <section className="py-20 bg-background border-t border-white/5">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold font-display text-center mb-4 text-white">
                    Real Revenue Outcomes
                </h2>
                <p className="text-center text-slate-400 mb-12">
                    See how businesses automate lead qualification and book meetings without hiring.
                </p>
                <div className="grid md:grid-cols-3 gap-8">
                    <AnimatePresence mode="wait">
                        {visibleTestimonials.map((t, i) => (
                            <motion.div
                                key={`${currentSet}-${i}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3, delay: i * 0.1 }}
                                onClick={handleCardClick}
                                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/30 hover:bg-white/[0.07] transition-all cursor-pointer flex flex-col group"
                            >
                                <div className="text-4xl text-primary font-serif mb-4">"</div>
                                <p className="text-lg text-slate-200 mb-6 flex-grow italic">
                                    {t.quote}
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all flex-shrink-0">
                                        <Image
                                            src={t.avatar}
                                            alt={t.author}
                                            width={56}
                                            height={56}
                                            className="object-cover"
                                            unoptimized
                                        />
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">{t.author}</div>
                                        <div className="text-sm text-slate-400">{t.location}</div>
                                        <div className="text-sm text-primary font-medium">{t.role}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Pagination dots */}
                <div className="flex justify-center gap-2 mt-8">
                    {[0, 1, 2].map((index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSet(index)}
                            className={`w-2 h-2 rounded-full transition-all ${currentSet === index
                                ? "bg-primary w-8"
                                : "bg-white/20 hover:bg-white/40"
                                }`}
                            aria-label={`Show testimonial set ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}