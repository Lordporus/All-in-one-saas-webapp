"use client";
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, MapPin, Building2, Users, ShoppingCart, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function FilterBar() {
    const [selectedIndustry, setSelectedIndustry] = useState("");
    const [selectedCity, setSelectedCity] = useState("");

    // Custom Leads Logic
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(""); // "100", "500", "1000", "custom"
    const [customQtyValue, setCustomQtyValue] = useState("");
    const [showBuyButton, setShowBuyButton] = useState(false);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        businessName: ""
    });

    // Industry Dropdown State
    const [isIndustryOpen, setIsIndustryOpen] = useState(false);
    const industryDropdownRef = useRef<HTMLDivElement>(null);

    // City Dropdown State
    const [isCityOpen, setIsCityOpen] = useState(false);
    const cityDropdownRef = useRef<HTMLDivElement>(null);

    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
            if (industryDropdownRef.current && !industryDropdownRef.current.contains(event.target as Node)) {
                setIsIndustryOpen(false);
            }
            if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
                setIsCityOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const industries = [
        "Healthcare", "Real Estate", "Agencies", "Education", "E-commerce",
        "Marketing", "Technology", "Construction", "Logistics",
        "Finance", "Legal", "Automotive", "Hospitality",
        "Manufacturing", "Retail"
    ];

    const cities = [
        "Mumbai", "Delhi", "Bangalore", "Hyderabad",
        "Chennai", "Pune", "Kolkata", "Ahmedabad",
        "Jaipur", "Surat", "Lucknow", "Kanpur"
    ];

    const handleIndustrySelect = (ind: string) => {
        setSelectedIndustry(ind);
        setIsIndustryOpen(false);
        // Reset dependent fields
        if (ind !== selectedIndustry) {
            setSelectedCity("");
            setSelectedOption("");
            setShowBuyButton(false);
        }
    };

    const handleCitySelect = (city: string) => {
        setSelectedCity(city);
        setIsCityOpen(false);
        if (city !== selectedCity) {
            setSelectedOption("");
            setShowBuyButton(false);
        }
    };

    const handleOptionSelect = (option: string) => {
        setSelectedOption(option);
        setIsDropdownOpen(false);

        if (option === "custom") {
            setShowBuyButton(false); // Hide until valid input
            setCustomQtyValue("");
        } else {
            setShowBuyButton(true);
        }
    };

    const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        // Allow numeric only, max 2500
        if (val === "" || (/^\d+$/.test(val) && parseInt(val) <= 2500)) {
            setCustomQtyValue(val);
            setShowBuyButton(val !== "" && parseInt(val) > 0);
        }
    };

    const handleBuyNowClick = () => {
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const orderDetails = {
            industry: selectedIndustry,
            city: selectedCity,
            quantity: selectedOption === 'custom' ? customQtyValue : selectedOption,
            userDetails: formData
        };

        console.log("Order Email Sent:", orderDetails);

        setIsSubmitting(false);
        setIsModalOpen(false);

        // Reset Logic or redirect could go here
        alert("Order received. We will process and deliver manually.");

        // Optional: Reset form
        setFormData({ fullName: "", phone: "", email: "", businessName: "" });
    };

    return (
        <div className="w-full max-w-6xl mx-auto mb-10 mt-6 px-4">
            <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 md:p-8">

                {/* Row 1: Three Equal Slots */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

                    {/* Slot 1: Industry */}
                    <div className="relative" ref={industryDropdownRef}>
                        <div
                            onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                            className={`w-full h-14 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-10 flex items-center text-sm font-medium cursor-pointer relative hover:border-primary/50 transition-colors ${isIndustryOpen ? 'ring-2 ring-primary/20 border-primary' : ''}`}
                        >
                            <span className={selectedIndustry ? "text-foreground" : "text-muted-foreground"}>
                                {selectedIndustry || "Select Industry"}
                            </span>
                            <Building2 className="absolute left-3 w-5 h-5 text-muted-foreground" />
                            <ChevronDown className={`absolute right-3 w-5 h-5 text-muted-foreground transition-transform ${isIndustryOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {/* Industry Dropdown Menu */}
                        {isIndustryOpen && (
                            <div className="absolute z-10 w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                                {industries.map((industry) => (
                                    <button
                                        key={industry}
                                        onClick={() => handleIndustrySelect(industry)}
                                        className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-medium transition-colors first:rounded-t-xl last:rounded-b-xl"
                                    >
                                        {industry}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Slot 2: City */}
                    <div className="relative" ref={cityDropdownRef}>
                        <div
                            onClick={() => setIsCityOpen(!isCityOpen)}
                            className={`w-full h-14 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-10 flex items-center text-sm font-medium cursor-pointer relative hover:border-primary/50 transition-colors ${isCityOpen ? 'ring-2 ring-primary/20 border-primary' : ''}`}
                        >
                            <span className={selectedCity ? "text-foreground" : "text-muted-foreground"}>
                                {selectedCity || "Select City"}
                            </span>
                            <MapPin className="absolute left-3 w-5 h-5 text-muted-foreground" />
                            <ChevronDown className={`absolute right-3 w-5 h-5 text-muted-foreground transition-transform ${isCityOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {/* City Dropdown Menu */}
                        {isCityOpen && (
                            <div className="absolute z-10 w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                                {cities.map((city) => (
                                    <button
                                        key={city}
                                        onClick={() => handleCitySelect(city)}
                                        className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-medium transition-colors first:rounded-t-xl last:rounded-b-xl"
                                    >
                                        {city}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Slot 3: Quantity */}
                    <div className="relative" ref={dropdownRef}>
                        <div
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className={`w-full h-14 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-10 flex items-center text-sm font-medium cursor-pointer relative hover:border-primary/50 transition-colors ${isDropdownOpen ? 'ring-2 ring-primary/20 border-primary' : ''}`}
                        >
                            <span className={selectedOption ? "text-foreground" : "text-muted-foreground"}>
                                {selectedOption === 'custom' ? `${customQtyValue || 'Custom'} Leads` : selectedOption ? `${selectedOption} Leads` : "Select Quantity"}
                            </span>
                            <Users className="absolute left-3 w-5 h-5 text-muted-foreground" />
                            <ChevronDown className={`absolute right-3 w-5 h-5 text-muted-foreground transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {isDropdownOpen && (
                            <div className="absolute z-10 w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl shadow-xl overflow-hidden">
                                <button
                                    onClick={() => handleOptionSelect("100")}
                                    className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-medium transition-colors"
                                >
                                    100 Leads
                                </button>
                                <button
                                    onClick={() => handleOptionSelect("500")}
                                    className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-medium transition-colors"
                                >
                                    500 Leads
                                </button>
                                <button
                                    onClick={() => handleOptionSelect("1000")}
                                    className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-medium transition-colors"
                                >
                                    1000 Leads
                                </button>
                                <button
                                    onClick={() => handleOptionSelect("custom")}
                                    className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 text-sm font-medium text-primary transition-colors border-t border-slate-100 dark:border-white/5"
                                >
                                    Custom leads
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Row 2: Logic for Custom Input & Buy Button */}
                <div className="min-h-[60px] flex items-center justify-center">

                    {/* Custom Input Field */}
                    {selectedOption === 'custom' && (
                        <div className="w-full max-w-sm animate-in fade-in slide-in-from-top-2 duration-300">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Enter lead quantity (0–2500)"
                                    value={customQtyValue}
                                    onChange={handleCustomInputChange}
                                    className="w-full h-14 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 text-center text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-muted-foreground"
                                    autoFocus
                                />
                            </div>
                            <p className="text-xs text-center text-muted-foreground mt-2">Maximum 2500 leads per order</p>
                        </div>
                    )}

                    {/* Buy Now Button */}
                    {showBuyButton && (
                        <div className={`w-full max-w-sm animate-in fade-in slide-in-from-top-2 duration-300 ${selectedOption === 'custom' ? 'mt-4' : ''}`}>
                            <Button onClick={handleBuyNowClick} className="w-full h-14 text-lg shadow-xl shadow-primary/20 rounded-xl">
                                <ShoppingCart className="mr-2 w-5 h-5" />
                                Buy Now {selectedOption === 'custom' ? `(${customQtyValue} Leads)` : `(${selectedOption} Leads)`}
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            {/* CHECKOUT MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl w-full max-w-lg shadow-2xl relative animate-in zoom-in-95 duration-200 flex flex-col max-h-[75vh]">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors z-10"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Fixed Header */}
                        <div className="p-6 pb-2 flex-none">
                            <h3 className="text-2xl font-bold mb-4 text-foreground">Finalize Your Order</h3>
                            <div className="bg-slate-50 dark:bg-white/5 rounded-lg p-4 text-sm">
                                <div className="flex justify-between mb-2">
                                    <span className="text-muted-foreground">Industry:</span>
                                    <span className="font-medium">{selectedIndustry}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-muted-foreground">City:</span>
                                    <span className="font-medium">{selectedCity}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Quantity:</span>
                                    <span className="font-bold text-primary">{selectedOption === 'custom' ? customQtyValue : selectedOption} Leads</span>
                                </div>
                            </div>
                        </div>

                        {/* Scrollable Form Body */}
                        <div className="p-6 pt-2 overflow-y-auto flex-1 custom-scrollbar">
                            <form id="filterbar-checkout-form" onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">Full Name <span className="text-red-500">*</span></label>
                                    <input
                                        required
                                        className="w-full h-11 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-foreground">Phone <span className="text-red-500">*</span></label>
                                        <input
                                            required
                                            type="tel"
                                            className="w-full h-11 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            placeholder="+91..."
                                            value={formData.phone}
                                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-foreground">Email <span className="text-red-500">*</span></label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full h-11 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                            placeholder="you@company.com"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">Business Name <span className="text-muted-foreground">(Optional)</span></label>
                                    <input
                                        className="w-full h-11 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                        placeholder="Your agency or company name"
                                        value={formData.businessName}
                                        onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                                    />
                                </div>
                            </form>
                        </div>

                        {/* Fixed Footer */}
                        <div className="p-6 pt-2 flex-none border-t border-transparent">
                            <Button
                                type="submit"
                                form="filterbar-checkout-form"
                                disabled={isSubmitting}
                                className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                                        Processing Order...
                                    </>
                                ) : (
                                    "Proceed to Payment"
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}