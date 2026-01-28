"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import {
    User, Mail, Phone, Building2, LogOut, CheckCircle, Save,
    Briefcase, MapPin, BarChart3, Shield, Key, History, HelpCircle, FileText, Camera, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { supabase } from '@/lib/supabaseClient';

export default function ProfilePage() {
    const router = useRouter();
    const { user, loading: authLoading, signOut } = useAuth();
    const { profile, loading: profileLoading } = useProfile();
    const loading = authLoading || profileLoading;
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        businessName: '',
        // Business Preferences
        industry: '',
        city: '',
        leadQuantity: '500'
    });

    // UI State
    const [isSaving, setIsSaving] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Sync profile data to form when loaded
    useEffect(() => {
        if (!loading && !user) {
            router.push('/');
            return;
        }

        if (profile) {
            setFormData(prev => ({
                ...prev,
                fullName: profile.full_name || '',
                phone: profile.phone || '',
                email: profile.email || user?.email || '',
                businessName: profile.business_name || '',
                industry: profile.industry || '',
                city: profile.city || '',
                leadQuantity: profile.lead_quantity || '500'
            }));
            if (profile.avatar_url) {
                setPhotoPreview(profile.avatar_url);
            }
        } else if (user) {
            // ✅ Fallback to user metadata if profile not yet created
            setFormData(prev => ({
                ...prev,
                fullName: user.user_metadata?.full_name || '',
                phone: user.user_metadata?.phone_number || '',
                email: user.email || '',
            }));
        }
    }, [profile, user, loading, router]);

    const handleLogout = async () => {
        await signOut();
        router.push('/');
    };

    const handlePhotoClick = () => {
        fileInputRef.current?.click();
    };

    const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !user) return;

        // Create a preview immediately (optional, for UX)
        const reader = new FileReader();
        reader.onloadend = () => {
            setPhotoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload to Supabase Storage
        setIsSaving(true);
        const fileExt = file.name.split('.').pop();
        const fileName = `${user.id}-${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('avatars')
            .upload(filePath, file);

        if (uploadError) {
            console.error('Error uploading avatar:', uploadError);
            alert('Failed to upload image. Please try again.');
            setIsSaving(false);
            return;
        }

        // Get Public URL
        const { data: { publicUrl } } = supabase.storage
            .from('avatars')
            .getPublicUrl(filePath);

        // Convert the preview state to the real URL (or just let the save handle it?)
        // Better to save it to state or directly to DB if we want immediate persistence
        // For now, let's just update the preview and keep it in a temp variable if needed, 
        // OR we can auto-save the profile with the new URL?
        // Let's UPDATE the profile immediately with the new avatar URL for better UX
        const { error: updateError } = await supabase
            .from('profiles')
            .upsert({
                id: user.id,
                avatar_url: publicUrl,
                updated_at: new Date().toISOString(),
            });

        setIsSaving(false);
        if (updateError) {
            console.error('Error updating profile with avatar:', updateError);
        } else {
            setPhotoPreview(publicUrl);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setIsSaving(true);

        const { error } = await supabase
            .from('profiles')
            .upsert({
                id: user.id,
                full_name: formData.fullName,
                phone: formData.phone,
                email: formData.email,
                business_name: formData.businessName,
                industry: formData.industry,
                city: formData.city,
                lead_quantity: formData.leadQuantity,
                updated_at: new Date().toISOString(),
            });

        setIsSaving(false);

        if (error) {
            console.error('Profile update error:', error);
            console.error('Error details:', {
                message: error.message,
                details: error.details,
                hint: error.hint,
                code: error.code
            });
            alert(`Failed to update profile: ${error.message}`);
        } else {
            setShowSuccess(true);
            setIsEditing(false); // Toggle back to view mode
            setTimeout(() => setShowSuccess(false), 3000);
        }
    };

    if (loading) {
        // Debugging infinite load
        // console.log('ProfilePage Loading:', { authLoading, profileLoading, user });
        return (
            <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    // if (!profile) return null; // Removed to allow empty state rendering

    return (
        <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-background text-foreground flex justify-center">

            <div className="w-full max-w-3xl space-y-8">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold font-display text-white mb-2">My Profile</h1>
                    <p className="text-muted-foreground">Manage your account information</p>
                </div>

                {/* 1. BASIC INFORMATION */}
                <section className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl relative overflow-hidden">
                    {/* Success Message Toast - Inline */}
                    <AnimatePresence>
                        {showSuccess && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="absolute top-0 left-0 right-0 bg-emerald-500/10 border-b border-emerald-500/20 py-3 px-6 flex items-center justify-center gap-2 text-emerald-400 text-sm font-medium z-10"
                            >
                                <CheckCircle className="w-4 h-4" />
                                Profile updated successfully.
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <User className="w-5 h-5 text-primary" /> Basic Information
                        </h2>
                        {!isEditing && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setIsEditing(true)}
                                className="text-sm"
                            >
                                Edit Personal Detail
                            </Button>
                        )}
                    </div>

                    <form onSubmit={handleSave} className="space-y-6">
                        {/* Avatar / Identity */}
                        <div className="flex flex-col items-center mb-6">
                            <div
                                onClick={isEditing ? handlePhotoClick : undefined}
                                className={`group relative w-24 h-24 rounded-full overflow-hidden border-2 border-white/10 shadow-inner transition-colors ${isEditing ? 'cursor-pointer hover:border-primary/50' : ''}`}
                            >
                                {photoPreview ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={photoPreview}
                                        alt="Profile Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className={`w-full h-full bg-slate-800 flex items-center justify-center text-slate-400 transition-colors ${isEditing ? 'group-hover:bg-slate-700' : ''}`}>
                                        <User className="w-10 h-10" />
                                    </div>
                                )}

                                {/* Overlay - Only in Edit Mode */}
                                {isEditing && (
                                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                        <Camera className="w-6 h-6 text-white mb-1" />
                                        <span className="text-[10px] text-white font-medium uppercase tracking-wide">Edit</span>
                                    </div>
                                )}
                            </div>

                            {isEditing && (
                                <div className="mt-3 text-sm text-slate-500">
                                    <button
                                        type="button"
                                        onClick={handlePhotoClick}
                                        className="hover:text-primary transition-colors"
                                    >
                                        Change Profile Photo
                                    </button>
                                </div>
                            )}

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handlePhotoChange}
                                accept="image/png, image/jpeg, image/webp"
                                className="hidden"
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Full Name</label>
                                <input
                                    type="text"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    className={`w-full h-11 bg-black/20 border border-white/10 rounded-lg px-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600 ${!isEditing ? 'opacity-60 cursor-not-allowed' : ''}`}
                                    placeholder="Enter your full name"
                                    required
                                    disabled={!isEditing}
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Phone Number</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className={`w-full h-11 bg-black/20 border border-white/10 rounded-lg px-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600 ${!isEditing ? 'opacity-60 cursor-not-allowed' : ''}`}
                                    placeholder="+1 (000) 000-0000"
                                    required
                                    disabled={!isEditing}
                                />
                            </div>
                        </div>

                        {/* Email (Read Only) */}
                        <div className="space-y-2 opacity-75">
                            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                Email Address
                                <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded border border-emerald-500/20 ml-2">Verified</span>
                            </label>
                            <input
                                type="email"
                                value={formData.email}
                                readOnly
                                className="w-full h-11 bg-white/5 border border-transparent rounded-lg px-4 text-slate-400 cursor-not-allowed focus:outline-none"
                            />
                        </div>

                        {/* Business Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                Business Name <span className="text-xs text-slate-500">(Optional)</span>
                            </label>
                            <input
                                type="text"
                                value={formData.businessName}
                                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                className={`w-full h-11 bg-black/20 border border-white/10 rounded-lg px-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600 ${!isEditing ? 'opacity-60 cursor-not-allowed' : ''}`}
                                placeholder="e.g. Acme Studio"
                                disabled={!isEditing}
                            />
                        </div>

                        {isEditing && (
                            <div className="pt-2">
                                <Button
                                    type="submit"
                                    className="w-full md:w-auto px-8 h-11 text-base font-semibold"
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <span className="flex items-center gap-2">
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                                className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                                            />
                                            Saving...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <Save className="w-4 h-4" /> Save Changes
                                        </span>
                                    )}
                                </Button>
                            </div>
                        )}
                    </form>
                </section>



                {/* 3. MY ORDERS */}
                <section className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <History className="w-5 h-5 text-primary" /> My Orders
                    </h2>

                    <div className="bg-black/20 rounded-xl p-4 border border-white/5 space-y-4">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Last Plan</div>
                                <div className="text-white font-medium">Growth (500 Leads)</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Status</div>
                                <div className="text-emerald-400 font-medium flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Delivered
                                </div>
                            </div>
                            <div className="lg:col-span-2">
                                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Timeline</div>
                                <div className="text-slate-300">Delivered within 24 hours</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Button variant="outline" className="w-full sm:w-auto">
                            View Order History
                        </Button>
                    </div>
                </section>

                {/* 4. SECURITY */}
                <section className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-primary" /> Security
                    </h2>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                            <div>
                                <div className="text-sm font-medium text-white">Email Status</div>
                                <div className="text-xs text-slate-500">Your email is verified</div>
                            </div>
                            <div className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">Verified</div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                            <div>
                                <div className="text-sm font-medium text-white">Last Login</div>
                                <div className="text-xs text-slate-500">Today, 10:23 AM</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Button variant="outline" className="text-slate-300 hover:text-white">
                            <Key className="w-4 h-4 mr-2" /> Change Password
                        </Button>
                    </div>
                </section>

                {/* 5. ACCOUNT ACTIONS */}
                <section className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm shadow-xl">
                    <h2 className="text-xl font-bold text-white mb-6">Account Actions</h2>

                    <div className="flex flex-col md:flex-row gap-4">
                        <Link href="/contact" className="flex-1">
                            <Button variant="outline" className="w-full justify-start h-12">
                                <HelpCircle className="w-4 h-4 mr-2" /> Contact Support
                            </Button>
                        </Link>
                        <Link href="/refund-policy" className="flex-1">
                            <Button variant="outline" className="w-full justify-start h-12">
                                <FileText className="w-4 h-4 mr-2" /> View Refund Policy
                            </Button>
                        </Link>
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="flex-1 h-12 text-sm font-semibold text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex items-center justify-center gap-2 border border-red-500/20"
                        >
                            <LogOut className="w-4 h-4" /> Log Out
                        </button>
                    </div>
                </section>

            </div>
        </div>
    );
}
