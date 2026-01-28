"use client";
import React, { useState } from 'react';
import { X, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabaseClient';

interface BookDemoModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        industry: "",
        businessName: "",
        demoTime: ""
    });

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // ✅ Save demo request to Supabase
            const { error } = await supabase.from('demo_requests').insert([
                {
                    phone: formData.phone,
                    email: formData.email,
                    industry: formData.industry,
                    business_name: formData.businessName,
                    preferred_time: formData.demoTime,
                }
            ]);

            if (error) {
                console.error('Error submitting demo request:', error);
                alert('Failed to submit demo request. Please try again.');
                setIsSubmitting(false);
                return;
            }

            setIsSubmitting(false);
            setIsSuccess(true);
        } catch (err: any) {
            console.error('Unexpected error:', err);
            alert('An unexpected error occurred. Please try again.');
            setIsSubmitting(false);
        }
    };

    const resetAndClose = () => {
        setIsSuccess(false);
        setFormData({
            name: "",
            phone: "",
            email: "",
            industry: "",
            businessName: "",
            demoTime: ""
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl w-full max-w-md shadow-2xl relative animate-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">

                {/* Close Button */}
                {!isSuccess && (
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors z-10"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}

                {/* Success View */}
                {isSuccess ? (
                    <div className="p-8 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                        <div className="w-20 h-20 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
                            <CheckCircle2 className="w-10 h-10" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">🎉 Demo Requested Successfully!</h3>
                        <p className="text-muted-foreground mb-8 text-lg">
                            Our team will contact you within 24 hours to schedule your live walkthrough.
                        </p>
                        <Button onClick={resetAndClose} className="w-full max-w-xs h-12 text-lg">
                            Close
                        </Button>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="p-6 pb-2 flex-none">
                            <h3 className="text-2xl font-bold text-foreground">Book a Live Demo</h3>
                            <p className="text-sm text-muted-foreground mt-1">See how our AI system can automate your growth.</p>
                        </div>

                        {/* Scrollable Form Body */}
                        <div className="p-6 pt-4 overflow-y-auto flex-1 custom-scrollbar">
                            <form id="book-demo-form" onSubmit={handleSubmit} className="space-y-4">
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
                                    <label className="text-sm font-medium text-foreground">Business / Industry <span className="text-red-500">*</span></label>
                                    <select
                                        required
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        value={formData.industry}
                                        onChange={e => setFormData({ ...formData, industry: e.target.value })}
                                    >
                                        <option value="" disabled className="bg-white dark:bg-slate-900">Select your industry</option>
                                        <option value="Real Estate" className="bg-white dark:bg-slate-900">Real Estate</option>
                                        <option value="Healthcare" className="bg-white dark:bg-slate-900">Healthcare</option>
                                        <option value="Education" className="bg-white dark:bg-slate-900">Education</option>
                                        <option value="Marketing" className="bg-white dark:bg-slate-900">Marketing Agency</option>
                                        <option value="E-commerce" className="bg-white dark:bg-slate-900">E-commerce</option>
                                        <option value="Other" className="bg-white dark:bg-slate-900">Other</option>
                                    </select>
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

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-foreground">Preferred Demo Time <span className="text-red-500">*</span></label>
                                    <select
                                        required
                                        className="w-full h-10 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        value={formData.demoTime}
                                        onChange={e => setFormData({ ...formData, demoTime: e.target.value })}
                                    >
                                        <option value="" disabled className="bg-white dark:bg-slate-900">Select time preference</option>
                                        <option value="Today" className="bg-white dark:bg-slate-900">Today</option>
                                        <option value="Tomorrow" className="bg-white dark:bg-slate-900">Tomorrow</option>
                                        <option value="This Week" className="bg-white dark:bg-slate-900">This Week</option>
                                    </select>
                                </div>
                            </form>
                        </div>

                        {/* Fixed Footer */}
                        <div className="p-6 pt-2 flex-none border-t border-transparent">
                            <Button
                                type="submit"
                                form="book-demo-form"
                                disabled={isSubmitting}
                                className="w-full h-12 text-base font-bold shadow-lg shadow-primary/25"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                                        Scheduling...
                                    </>
                                ) : (
                                    "Confirm Demo"
                                )}
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
