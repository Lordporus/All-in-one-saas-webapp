"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { BookDemoModal } from '@/components/common/BookDemoModal';
import { User, ShoppingBag, Zap, Mail, Phone, Calendar, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useProfile } from '@/hooks/useProfile';

export default function DashboardPage() {
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();
    const { profile, loading: profileLoading } = useProfile();
    const loading = authLoading || profileLoading;
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
        }
    }, [loading, user, router]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) return null; // Should redirect by now

    return (
        <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-background text-foreground">
            {/* Header */}
            <div className="mb-10">
                <h1 className="text-4xl font-bold font-display text-white mb-2">
                    Welcome, {profile?.full_name || user?.email || 'User'}
                </h1>
                <p className="text-muted-foreground">Manage your orders and services</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* CARD 1 — My Orders */}
                <div className="lg:col-span-2 bg-slate-900/50 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <ShoppingBag className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-xl font-bold text-white">My Orders</h2>
                    </div>

                    {/* Order List / Empty State */}
                    <div className="min-h-[200px] flex flex-col justify-center items-center text-center p-8 border border-dashed border-white/10 rounded-xl bg-black/20">
                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                            <ShoppingBag className="w-6 h-6 text-slate-500" />
                        </div>
                        <p className="text-slate-400 max-w-xs">
                            Your orders will appear here once you make a purchase.
                        </p>
                        <Link href="/leads" className="mt-4 text-primary text-sm font-medium hover:underline">
                            Browse Products
                        </Link>
                    </div>
                </div>

                {/* Right Column Stack */}
                <div className="space-y-6">
                    {/* CARD 2 — Quick Actions */}
                    <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Zap className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-xl font-bold text-white">Quick Actions</h2>
                        </div>

                        <div className="space-y-3">
                            <Link href="/leads" className="block w-full">
                                <Button variant="outline" className="w-full justify-between group">
                                    Buy More Leads
                                    <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                                </Button>
                            </Link>

                            <Button
                                variant="outline"
                                className="w-full justify-between group"
                                onClick={() => setIsDemoModalOpen(true)}
                            >
                                Book a Demo
                                <Calendar className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                            </Button>

                            <Link href="/contact" className="block w-full">
                                <Button variant="outline" className="w-full justify-between group">
                                    Contact Support
                                    <Mail className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* CARD 3 — Account Status */}
                    <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <User className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-xl font-bold text-white">Account Status</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                                <span className="text-sm text-slate-400">Account</span>
                                <span className="text-sm font-medium text-emerald-400 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                                    {/* Could be dynamic later if we have status in profiles */}
                                    Active
                                </span>
                            </div>

                            <div className="space-y-1">
                                <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">Contact Info</div>
                                <div className="flex items-center gap-3 text-sm text-slate-300">
                                    <Mail className="w-4 h-4 text-slate-500" />
                                    {profile?.email || user?.email || 'No email provided'}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-300">
                                    <Phone className="w-4 h-4 text-slate-500" />
                                    {profile?.phone || user?.phone || 'No phone provided'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reuse the existing BookDemoModal */}
            <BookDemoModal
                isOpen={isDemoModalOpen}
                onClose={() => setIsDemoModalOpen(false)}
            />
        </div>
    );
}
