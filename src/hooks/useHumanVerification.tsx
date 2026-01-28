"use client";
import { useState, useEffect } from 'react';

/**
 * Hook for invisible human verification.
 * Currently uses a simple hidden field logic.
 * Designed to be replaced by Cloudflare Turnstile or Google reCAPTCHA v3.
 */
export function useHumanVerification() {
    // In a real implementation, this would be the token from the captcha service
    const [verificationToken, setVerificationToken] = useState<string | boolean>(false);

    useEffect(() => {
        // Simulate obtaining a token on mount (invisible)
        const generateToken = async () => {
            // Simulate network delay if needed, or just set true
            // setTimeout(() => setVerificationToken(true), 500); 
            setVerificationToken(true);
        };

        generateToken();
    }, []);

    const HiddenVerificationField = () => (
        <input
            type="hidden"
            name="human_verification"
            value={verificationToken.toString()}
        />
    );

    const validateVerification = () => {
        if (!verificationToken) {
            return false;
        }
        return true;
    };

    return {
        verificationToken,
        HiddenVerificationField,
        validateVerification
    };
}
