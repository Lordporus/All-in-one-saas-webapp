"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, ArrowRight, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabaseClient';

interface ForgotPasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSignInClick: () => void;
}

export function ForgotPasswordModal({ isOpen, onClose, onSignInClick }: ForgotPasswordModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | undefined>();

    const validate = () => {
        if (!email) {
            setError('Email is required');
            return false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Please enter a valid email');
            return false;
        }
        setError(undefined);
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);

        try {
            // ✅ Send password reset email via Supabase
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password`,
            });

            if (error) {
                setError(error.message);
                setIsLoading(false);
                return;
            }

            setIsLoading(false);
            setIsSubmitted(true);
        } catch (err: any) {
            console.error('Password reset error:', err);
            setError(err.message || 'An unexpected error occurred.');
            setIsLoading(false);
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
                                <h2 className="text-xl font-bold font-display text-white">Reset Password</h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6 overflow-y-auto">
                                {!isSubmitted ? (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <p className="text-slate-400 text-sm mb-6">
                                            Enter the email address associated with your account and we'll send you a link to reset your password.
                                        </p>

                                        {/* Email Field */}
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <label className="text-sm font-medium text-slate-300">Email</label>
                                                {error && (
                                                    <span className="text-xs text-red-400 flex items-center gap-1">
                                                        <AlertCircle className="w-3 h-3" /> {error}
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
                                                        if (error) setError(undefined);
                                                    }}
                                                    className={`w-full h-11 bg-black/20 border rounded-lg pl-10 pr-4 text-white focus:outline-none focus:ring-1 transition-all placeholder:text-slate-600 ${error
                                                        ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'
                                                        : 'border-white/10 focus:border-primary/50 focus:ring-primary/50'
                                                        }`}
                                                    placeholder="you@email.com"
                                                />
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
                                                    Send Reset Link <ArrowRight className="w-4 h-4 ml-2" />
                                                </>
                                            )}
                                        </Button>

                                        <div className="text-center mt-4">
                                            <button
                                                type="button"
                                                onClick={onSignInClick}
                                                className="text-sm text-slate-400 hover:text-white transition-colors flex items-center justify-center mx-auto gap-2"
                                            >
                                                Back to Sign In
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="text-center py-6">
                                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <CheckCircle className="w-8 h-8 text-green-500" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">Check your email</h3>
                                        <p className="text-slate-400 text-sm mb-6">
                                            We have sent a password reset link to <strong>{email}</strong>.
                                        </p>
                                        <Button
                                            onClick={onSignInClick}
                                            variant="outline"
                                            className="w-full h-11"
                                        >
                                            Back to Sign In
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
