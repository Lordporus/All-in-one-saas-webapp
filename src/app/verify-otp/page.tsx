"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/Button";
import { Loader2, ArrowRight, ShieldCheck, Mail } from "lucide-react";

function VerifyOtpContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    // Get email from query params
    const email = searchParams.get("email") || "";

    const [otp, setOtp] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!otp || otp.length !== 6) {
            setError("Please enter a valid 6-digit code.");
            return;
        }

        if (!email) {
            setError("Missing email. Please restart signup.");
            return;
        }

        setIsLoading(true);

        try {
            // ✅ Correct OTP Verification for signUp()
            const { error: verifyError } = await supabase.auth.verifyOtp({
                email: email,
                token: otp,
                type: "signup", // ✅ FIXED (was email/magiclink)
            });

            if (verifyError) {
                throw verifyError;
            }

            // ✅ OTP Verified Successfully - Redirect to homepage with signin flag
            router.push("/?signin=true");

        } catch (err: any) {
            console.error("OTP Verification Error:", err);
            setError(err.message || "Invalid or expired verification code.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                        <ShieldCheck className="w-8 h-8" />
                    </div>

                    <h1 className="text-2xl font-bold text-white mb-2">
                        Verify Your Email
                    </h1>

                    <p className="text-slate-400">
                        We've sent a 6-digit code to your email.
                    </p>
                </div>

                <form onSubmit={handleVerify} className="space-y-6">
                    {/* Read-only Email Field */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="email"
                                value={email}
                                disabled
                                className="w-full h-11 bg-black/20 border border-white/10 rounded-lg pl-10 pr-4 text-slate-400 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* OTP Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">
                            Verification Code
                        </label>

                        <input
                            type="text"
                            value={otp}
                            onChange={(e) =>
                                setOtp(
                                    e.target.value.replace(/[^0-9]/g, "").slice(0, 6)
                                )
                            }
                            placeholder="123456"
                            className="w-full h-12 bg-black/20 border border-white/10 rounded-lg px-4 text-center text-2xl tracking-widest text-white focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all placeholder:text-slate-600 font-mono"
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400 text-center">
                            {error}
                        </div>
                    )}

                    {/* Verify Button */}
                    <Button
                        type="submit"
                        disabled={isLoading || otp.length !== 6}
                        className="w-full h-12 text-lg"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                Verifying...
                            </>
                        ) : (
                            <>
                                Verify Email <ArrowRight className="w-5 h-5 ml-2" />
                            </>
                        )}
                    </Button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                    Didn't receive the code? Check spam or signup again.
                </p>
            </div>
        </div>
    );
}

export default function VerifyOtpPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
                    Loading...
                </div>
            }
        >
            <VerifyOtpContent />
        </Suspense>
    );
}
