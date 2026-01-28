"use client";
import React, { useState } from 'react';
import { Button } from "@/components/ui/Button";
import { Mail, MapPin, Phone, Loader2, CheckCircle2 } from "lucide-react";
import { useHumanVerification } from "@/hooks/useHumanVerification";
import { supabase } from "@/lib/supabaseClient";

export default function ContactPage() {
    const { HiddenVerificationField, validateVerification } = useHumanVerification();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        businessName: "",
        message: ""
    });

    interface Errors {
        name?: string;
        email?: string;
        phone?: string;
        businessName?: string;
        message?: string;
    }

    const [errors, setErrors] = useState<Errors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => {
        let tempErrors: Errors = {};
        if (!formData.name) tempErrors.name = "Name is required";
        if (!formData.email) tempErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is invalid";
        if (!formData.phone) tempErrors.phone = "Phone is required";
        else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) tempErrors.phone = "Phone number is invalid";
        if (!formData.message) tempErrors.message = "Message is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateVerification()) {
            alert("Verification failed. Please refresh and try again.");
            return;
        }

        if (validate()) {
            setIsSubmitting(true);

            try {
                // ✅ Save contact message to Supabase
                const { error } = await supabase.from('contacts').insert([
                    {
                        name: formData.name,
                        email: formData.email,
                        message: formData.message,
                    }
                ]);

                if (error) {
                    console.error('Error submitting contact form:', error);
                    alert('Failed to send message. Please try again.');
                    setIsSubmitting(false);
                    return;
                }

                setIsSubmitted(true);
                setIsSubmitting(false);
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    businessName: "",
                    message: ""
                });
            } catch (err: any) {
                console.error('Unexpected error:', err);
                alert('An unexpected error occurred. Please try again.');
                setIsSubmitting(false);
            }
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-20 bg-background container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
                        Let's Scale Your Business
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Ready to automate? Buying leads? Technical questions? We're here.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>

                        {isSubmitted ? (
                            <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-4 animate-in fade-in zoom-in duration-300">
                                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                                <p className="text-slate-300">Thank you. We will get back to you shortly.</p>
                                <Button
                                    variant="secondary"
                                    className="mt-4"
                                    onClick={() => setIsSubmitted(false)}
                                >
                                    Send Another Message
                                </Button>
                            </div>
                        ) : (
                            <form className="space-y-5" onSubmit={handleSubmit}>
                                <HiddenVerificationField />
                                {/* Name Field */}
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-slate-300">Name <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="Your full name"
                                        value={formData.name}
                                        onChange={(e) => {
                                            setFormData({ ...formData, name: e.target.value });
                                            if (errors.name) setErrors({ ...errors, name: "" });
                                        }}
                                        className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 transition-colors ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : 'border-white/10 focus:border-primary focus:ring-primary'}`}
                                    />
                                    {errors.name && <p className="text-xs text-red-500 pl-1">{errors.name}</p>}
                                </div>

                                {/* Email Field */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-slate-300">Email <span className="text-red-500">*</span></label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="your@email.com"
                                        value={formData.email}
                                        onChange={(e) => {
                                            setFormData({ ...formData, email: e.target.value });
                                            if (errors.email) setErrors({ ...errors, email: "" });
                                        }}
                                        className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 transition-colors ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : 'border-white/10 focus:border-primary focus:ring-primary'}`}
                                    />
                                    {errors.email && <p className="text-xs text-red-500 pl-1">{errors.email}</p>}
                                </div>

                                {/* Phone Field */}
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-medium text-slate-300">Phone <span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        placeholder="+91 9XXXXXXXXX"
                                        value={formData.phone}
                                        onChange={(e) => {
                                            setFormData({ ...formData, phone: e.target.value });
                                            if (errors.phone) setErrors({ ...errors, phone: "" });
                                        }}
                                        className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 transition-colors ${errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : 'border-white/10 focus:border-primary focus:ring-primary'}`}
                                    />
                                    {errors.phone && <p className="text-xs text-red-500 pl-1">{errors.phone}</p>}
                                </div>

                                {/* Business Name Field (Optional) */}
                                <div className="space-y-2">
                                    <label htmlFor="businessName" className="text-sm font-medium text-slate-300">Business Name <span className="text-slate-500 text-xs ml-1">(Optional)</span></label>
                                    <input
                                        type="text"
                                        id="businessName"
                                        placeholder="Your business name (optional)"
                                        value={formData.businessName}
                                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                        className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                    />
                                </div>

                                {/* Message Field */}
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-slate-300">How can we help you? <span className="text-red-500">*</span></label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        placeholder="Describe your requirement in brief"
                                        value={formData.message}
                                        onChange={(e) => {
                                            setFormData({ ...formData, message: e.target.value });
                                            if (errors.message) setErrors({ ...errors, message: "" });
                                        }}
                                        className={`w-full bg-background border rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 transition-colors resize-none ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : 'border-white/10 focus:border-primary focus:ring-primary'}`}
                                        style={{ minHeight: '80px' }}
                                    />
                                    {errors.message && <p className="text-xs text-red-500 pl-1">{errors.message}</p>}
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full text-lg h-12 shadow-lg shadow-primary/20"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        "Send Message"
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>

                    {/* Contact Details */}
                    <div className="flex flex-col justify-center space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                            <p className="text-muted-foreground mb-8">
                                Fill out the form or reach us directly. Our team responds to all inquiries within 2 hours during business hours.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mr-4">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white">Email Us</h4>
                                    <p className="text-slate-300">hello@buildwithporus.com</p>
                                    <p className="text-sm text-muted-foreground">Support: support@buildwithporus.com</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mr-4">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white">Call Us</h4>
                                    <p className="text-slate-300">+91 9631327967</p>
                                    <p className="text-sm text-muted-foreground">Mon-Fri, 9am - 6pm IST</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 mr-4">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-white">Visit Us</h4>
                                    <p className="text-slate-300"> Startup Hub,DLF Cyber City</p>
                                    <p className="text-slate-300">Gurugram, India 122002</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
