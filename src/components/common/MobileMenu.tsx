"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, User, LayoutDashboard, Shield, FileText, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { User as SupabaseUser } from '@supabase/supabase-js';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    onOpenDemo: () => void;
    onSignIn: () => void;
    user: SupabaseUser | null;
    onSignOut: () => void;
}

export function MobileMenu({ isOpen, onClose, onOpenDemo, onSignIn, user, onSignOut }: MobileMenuProps) {
    const pathname = usePathname();
    // Lock body scroll when menu is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden"
                        style={{ zIndex: 9998 }}
                    />

                    {/* Menu Content */}
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 left-0 h-full w-[85%] max-w-[320px] bg-slate-950 border-r border-white/10 lg:hidden overflow-y-auto"
                        style={{ zIndex: 10000 }}
                    >
                        <div className="flex flex-col h-full bg-gradient-to-b from-slate-900 via-slate-950 to-black">
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-white/5">
                                <Link
                                    href="/"
                                    onClick={onClose}
                                    className="text-xl font-bold font-display tracking-tight text-white hover:text-primary transition-colors"
                                >
                                    Home
                                </Link>
                                <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Primary Navigation */}
                            <div className="p-6 space-y-6">
                                <nav className="flex flex-col space-y-6">
                                    <Link href="/leads" onClick={onClose} className="flex items-center justify-between text-lg font-medium text-slate-200 hover:text-primary transition-colors group">
                                        Leads
                                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
                                    </Link>
                                    <Link href="/products" onClick={onClose} className="flex items-center justify-between text-lg font-medium text-slate-200 hover:text-primary transition-colors group">
                                        Products
                                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
                                    </Link>
                                    <Link href="/bot" onClick={onClose} className="flex items-center justify-between text-lg font-medium text-slate-200 hover:text-primary transition-colors group">
                                        WhatsApp Bot
                                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
                                    </Link>
                                    <Link href="/courses" onClick={onClose} className="flex items-center justify-between text-lg font-medium text-slate-200 hover:text-primary transition-colors group">
                                        Courses
                                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
                                    </Link>
                                    <Link href="/contact" onClick={onClose} className="flex items-center justify-between text-lg font-medium text-slate-200 hover:text-primary transition-colors group">
                                        Contact
                                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-primary transition-colors" />
                                    </Link>
                                </nav>
                            </div>

                            {/* Primary CTA */}
                            <div className="px-6 pb-6 border-b border-white/5 space-y-4">
                                {user ? (
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            onClose();
                                            onSignOut();
                                        }}
                                        className="w-full h-12 text-base font-bold"
                                    >
                                        Log Out
                                    </Button>
                                ) : (
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            onClose();
                                            onSignIn();
                                        }}
                                        className="w-full h-12 text-base font-bold"
                                    >
                                        Sign In
                                    </Button>
                                )}
                                <Button
                                    onClick={() => {
                                        onClose();
                                        onOpenDemo();
                                    }}
                                    className="w-full h-12 text-base font-bold shadow-lg shadow-primary/20"
                                >
                                    Book a Demo
                                </Button>
                            </div>

                            {/* Company & Legal Section */}
                            <div className="p-6 space-y-4">
                                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Company</h4>
                                <nav className="flex flex-col space-y-4">
                                    <Link href="/about" onClick={onClose} className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                                        <HelpCircle className="w-4 h-4" /> About Us
                                    </Link>
                                    <Link href="/privacy" onClick={onClose} className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                                        <Shield className="w-4 h-4" /> Privacy Policy
                                    </Link>
                                    <Link href="/terms" onClick={onClose} className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                                        <FileText className="w-4 h-4" /> Terms of Service
                                    </Link>
                                    <Link href="/refund-policy" onClick={onClose} className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                                        <FileText className="w-4 h-4" /> Refund Policy
                                    </Link>
                                </nav>
                            </div>

                            {/* Account Section (Bottom) */}
                            {user && (
                                <div className="mt-auto p-6 bg-black/20 border-t border-white/5">
                                    <div className="space-y-3">
                                        <Link
                                            href="/profile"
                                            onClick={onClose}
                                            className={`flex items-center gap-3 text-sm font-medium transition-colors ${pathname === '/profile' ? 'text-primary' : 'text-slate-300 hover:text-white'
                                                }`}
                                        >
                                            <div className={`p-2 rounded-full ${pathname === '/profile' ? 'bg-primary/20' : 'bg-white/5'}`}>
                                                <User className={`w-4 h-4 ${pathname === '/profile' ? 'text-primary' : ''}`} />
                                            </div>
                                            My Profile
                                        </Link>
                                        <Link
                                            href="/dashboard"
                                            onClick={onClose}
                                            className={`flex items-center gap-3 text-sm font-medium transition-colors ${pathname === '/dashboard' ? 'text-primary' : 'text-slate-300 hover:text-white'
                                                }`}
                                        >
                                            <div className={`p-2 rounded-full ${pathname === '/dashboard' ? 'bg-primary/20' : 'bg-white/5'}`}>
                                                <LayoutDashboard className={`w-4 h-4 ${pathname === '/dashboard' ? 'text-primary' : ''}`} />
                                            </div>
                                            Dashboard
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

