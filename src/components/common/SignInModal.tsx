"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useHumanVerification } from '@/hooks/useHumanVerification';
import { supabase } from '@/lib/supabaseClient';

interface SignInModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSignUpClick: () => void;
    onForgotPasswordClick: () => void;
}

export function SignInModal({ isOpen, onClose, onSignUpClick, onForgotPasswordClick }: SignInModalProps) {
    const router = useRouter();
    const { HiddenVerificationField, validateVerification } = useHumanVerification();
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const validate = () => {
        const newErrors: { email?: string; password?: string } = {};
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateVerification()) {
            alert("Verification failed. Please refresh and try again.");
            return;
        }

        if (!validate()) return;

        setIsLoading(true);

        try {
            // 1. Attempt Login
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                console.error("Login failed:", error);
                alert(error.message);
                setIsLoading(false);
                return;
            }

            console.log("Login successful. Verifying session...");

            // 2. Verify Session Explicitly
            const { data: { session }, error: sessionError } = await supabase.auth.getSession();

            if (sessionError || !session) {
                console.error("Session verification failed:", sessionError);
                alert("Login successful but session could not be established. Please try again.");
                setIsLoading(false);
                return;
            }

            console.log("Session verified. Redirecting to /profile...");

            // 3. Success & Redirect
            // Use window.location to force a hard redirect and ensure fresh state
            setIsLoading(false);
            onClose();
            window.location.href = '/profile';

        } catch (err) {
            console.error("Unexpected login error:", err);
            setIsLoading(false);
            alert("An unexpected error occurred.");
        }
    };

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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="bg-slate-950 border border-white/10 rounded-2xl w-full max-w-md shadow-2xl pointer-events-auto overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-white/5">
                                <h2 className="text-xl font-bold font-display text-white">Sign In</h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6 overflow-y-auto">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <HiddenVerificationField />
                                    {/* Email Field */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <label className="text-sm font-medium text-slate-300">Email</label>
                                            {errors.email && (
                                                <span className="text-xs text-red-400 flex items-center gap-1">
                                                    <AlertCircle className="w-3 h-3" /> {errors.email}
                                                </span>
                                            )}
                                        </div>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => {
                                                    setEmail(e.target.value);
                                                    if (errors.email) setErrors({ ...errors, email: undefined });
                                                }}
                                                className={`w-full h-11 bg-black/20 border rounded-lg pl-10 pr-4 text-white focus:outline-none focus:ring-1 transition-all placeholder:text-slate-600 ${errors.email
                                                    ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                                                    : 'border-white/10 focus:border-primary/50 focus:ring-primary/50'
                                                    }`}
                                                placeholder="you@email.com"
                                            />
                                        </div>
                                    </div>

                                    {/* Password Field */}
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <label className="text-sm font-medium text-slate-300">Password</label>
                                            {errors.password && (
                                                <span className="text-xs text-red-400 flex items-center gap-1">
                                                    <AlertCircle className="w-3 h-3" /> {errors.password}
                                                </span>
                                            )}
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                            <input
                                                type="password"
                                                value={password}
                                                onChange={(e) => {
                                                    setPassword(e.target.value);
                                                    if (errors.password) setErrors({ ...errors, password: undefined });
                                                }}
                                                className={`w-full h-11 bg-black/20 border rounded-lg pl-10 pr-4 text-white focus:outline-none focus:ring-1 transition-all placeholder:text-slate-600 ${errors.password
                                                    ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                                                    : 'border-white/10 focus:border-primary/50 focus:ring-primary/50'
                                                    }`}
                                                placeholder="Enter your password"
                                            />
                                        </div>
                                        <div className="flex justify-end">
                                            <button
                                                type="button"
                                                onClick={onForgotPasswordClick}
                                                className="text-xs text-slate-400 hover:text-white transition-colors"
                                            >
                                                Forgot password?
                                            </button>
                                        </div>
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full h-11 text-base font-semibold mt-2"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                        ) : (
                                            <>
                                                Sign In <ArrowRight className="w-4 h-4 ml-2" />
                                            </>
                                        )}
                                    </Button>

                                    <div className="text-center text-sm text-slate-400 mt-4 space-x-1">
                                        <span>New here?</span>
                                        <button
                                            type="button"
                                            onClick={onSignUpClick}
                                            className="text-primary hover:underline font-medium"
                                        >
                                            Create an account
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
