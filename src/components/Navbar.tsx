"use client";
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabaseClient';
import { Button } from './ui/Button';
import { BookDemoForm } from '@/components/common/BookDemoForm';
import { BookDemoModal } from '@/components/common/BookDemoModal';
import { SignInModal } from '@/components/common/SignInModal';
import { SignUpModal } from '@/components/common/SignUpModal';
import { ForgotPasswordModal } from '@/components/common/ForgotPasswordModal';
import { MobileMenu } from '@/components/common/MobileMenu';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
    const router = useRouter();
    const { user, signOut } = useAuth();
    const [isDemoDropdownOpen, setIsDemoDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false); // For mobile/fallback
    const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
    const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
    const [isForgotPasswordModalOpen, setIsForgotPasswordModalOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDemoDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Handle Auth State - Managed by AuthContext now

    const handleSignOut = async () => {
        await signOut();
        router.push('/');
    };

    const toggleDropdown = () => {
        setIsDemoDropdownOpen(!isDemoDropdownOpen);
    };

    return (
        <>
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {/* Mobile Menu Trigger - Left Side */}
                        <button
                            className="lg:hidden text-white p-1 relative z-50"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                        </button>

                        <Link href="/" className="text-xl font-bold font-display tracking-tight text-white hover:opacity-80 transition-opacity">
                            BuildWithPorus
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-8">
                        <Link href="/leads" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Leads</Link>
                        <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Products</Link>
                        <Link href="/bot" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">WhatsApp Bot</Link>
                        <Link href="/courses" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Courses</Link>
                        <Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contact</Link>
                    </div>

                    <div className="flex items-center gap-4 relative">
                        {/* Desktop Book Demo - Inline Dropdown */}
                        <div className="hidden lg:flex items-center gap-4" ref={dropdownRef}>
                            {user ? (
                                <Button
                                    variant="outline"
                                    onClick={handleSignOut}
                                >
                                    Log Out
                                </Button>
                            ) : (
                                <Button
                                    variant="outline"
                                    onClick={() => setIsSignInModalOpen(true)}
                                >
                                    Sign In
                                </Button>
                            )}
                            <div className="relative">
                                <Button
                                    variant="default"
                                    onClick={toggleDropdown}
                                >
                                    Book a Demo
                                </Button>
                                <AnimatePresence>
                                    {isDemoDropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                                            transition={{ duration: 0.2, ease: "easeOut" }}
                                            className="absolute top-full right-0 mt-3 w-[400px] max-w-[90vw] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[60]"
                                        >
                                            <BookDemoForm onClose={() => setIsDemoDropdownOpen(false)} className="max-h-[80vh]" />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Mobile Menu Trigger removed from here */}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu & Modal Components - Rendered outside Nav to avoid stacking context issues */}
            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                onOpenDemo={() => setIsDemoModalOpen(true)}
                onSignIn={() => setIsSignInModalOpen(true)}
                user={user}
                onSignOut={handleSignOut}
            />
            <BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
            <SignInModal
                isOpen={isSignInModalOpen}
                onClose={() => setIsSignInModalOpen(false)}
                onSignUpClick={() => {
                    setIsSignInModalOpen(false);
                    setIsSignUpModalOpen(true);
                }}
                onForgotPasswordClick={() => {
                    setIsSignInModalOpen(false);
                    setIsForgotPasswordModalOpen(true);
                }}
            />
            <SignUpModal
                isOpen={isSignUpModalOpen}
                onClose={() => setIsSignUpModalOpen(false)}
                onSignInClick={() => {
                    setIsSignUpModalOpen(false);
                    setIsSignInModalOpen(true);
                }}
            />
            <ForgotPasswordModal
                isOpen={isForgotPasswordModalOpen}
                onClose={() => setIsForgotPasswordModalOpen(false)}
                onSignInClick={() => {
                    setIsForgotPasswordModalOpen(false);
                    setIsSignInModalOpen(true);
                }}
            />
        </>
    );
}

