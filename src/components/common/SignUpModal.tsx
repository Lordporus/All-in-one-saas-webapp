"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
    X,
    Mail,
    Lock,
    User,
    Phone,
    ArrowRight,
    Loader2,
    ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useHumanVerification } from "@/hooks/useHumanVerification";
import { supabase } from "@/lib/supabaseClient";

interface SignUpModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSignInClick: () => void;
}

export function SignUpModal({
    isOpen,
    onClose,
    onSignInClick,
}: SignUpModalProps) {
    const router = useRouter();
    const { HiddenVerificationField, validateVerification } =
        useHumanVerification();

    const [isLoading, setIsLoading] = useState(false);
    const [isHuman, setIsHuman] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    // ✅ Handle Input Change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((p) => ({ ...p, [name]: value }));

        if (errors[name]) {
            const copy = { ...errors };
            delete copy[name];
            setErrors(copy);
        }
    };

    // ✅ Validate Form
    const validate = () => {
        const e: Record<string, string> = {};

        if (!formData.fullName.trim()) e.fullName = "Full name required";

        if (!formData.email.trim()) e.email = "Email required";
        else if (!/\S+@\S+\.\S+/.test(formData.email))
            e.email = "Invalid email address";

        if (!formData.phone.trim()) e.phone = "Phone number required";

        if (!formData.password || formData.password.length < 6)
            e.password = "Password must be at least 6 characters";

        if (formData.password !== formData.confirmPassword)
            e.confirmPassword = "Passwords do not match";

        if (!isHuman) e.human = "Verification required";

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    // ✅ Standard Signup Flow (matches CreateAccountModal)
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Human verification placeholder
        if (!validateVerification()) {
            alert("Verification failed. Please refresh and try again.");
            return;
        }

        if (!validate()) return;

        setIsLoading(true);

        try {
            // ✅ Use signUp with password (consistent with CreateAccountModal)
            const { error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                        phone_number: formData.phone,
                    },
                },
            });

            if (error) {
                throw error;
            }

            // ✅ Redirect to OTP verification page (no alert popup)
            onClose();
            router.push(`/verify-otp?email=${encodeURIComponent(formData.email)}`);

        } catch (error: any) {
            console.error("Signup Error:", error);
            alert(error.message || "An error occurred during sign up.");
        } finally {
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
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-slate-950 border border-white/10 rounded-2xl w-full max-w-md shadow-2xl"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-white/5">
                                <h2 className="text-xl font-bold text-white">
                                    Create Account
                                </h2>
                                <button onClick={onClose}>
                                    <X className="w-5 h-5 text-slate-400" />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <HiddenVerificationField />

                                    {/* Inputs */}
                                    {[
                                        { name: "fullName", icon: User, label: "Full Name" },
                                        { name: "email", icon: Mail, label: "Email", type: "email" },
                                        { name: "phone", icon: Phone, label: "Phone Number" },
                                        {
                                            name: "password",
                                            icon: Lock,
                                            label: "Password",
                                            type: "password",
                                        },
                                        {
                                            name: "confirmPassword",
                                            icon: Lock,
                                            label: "Confirm Password",
                                            type: "password",
                                        },
                                    ].map((f) => (
                                        <div key={f.name}>
                                            <label className="text-sm text-slate-300">
                                                {f.label}
                                            </label>

                                            <div className="relative">
                                                <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                                                <input
                                                    name={f.name}
                                                    type={f.type || "text"}
                                                    value={(formData as any)[f.name]}
                                                    onChange={handleChange}
                                                    className="w-full h-11 bg-black/20 border border-white/10 rounded-lg pl-10 pr-4 text-white"
                                                />
                                            </div>

                                            {errors[f.name] && (
                                                <p className="text-xs text-red-400">
                                                    {errors[f.name]}
                                                </p>
                                            )}
                                        </div>
                                    ))}

                                    {/* Human Check */}
                                    <div
                                        onClick={() => setIsHuman(!isHuman)}
                                        className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer"
                                    >
                                        <ShieldCheck
                                            className={`w-5 h-5 ${isHuman ? "text-emerald-400" : "text-slate-500"
                                                }`}
                                        />
                                        <span className="text-sm text-slate-300">
                                            I am not a bot
                                        </span>
                                    </div>

                                    {errors.human && (
                                        <p className="text-xs text-red-400">{errors.human}</p>
                                    )}

                                    {/* Submit */}
                                    <Button
                                        type="submit"
                                        disabled={isLoading || !isHuman}
                                        className="w-full"
                                    >
                                        {isLoading ? (
                                            <Loader2 className="animate-spin" />
                                        ) : (
                                            <>
                                                Create Account <ArrowRight className="ml-2 w-4 h-4" />
                                            </>
                                        )}
                                    </Button>

                                    {/* Footer */}
                                    <p className="text-sm text-center text-slate-400">
                                        Already have an account?{" "}
                                        <button
                                            type="button"
                                            onClick={onSignInClick}
                                            className="text-primary underline"
                                        >
                                            Sign In
                                        </button>
                                    </p>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
