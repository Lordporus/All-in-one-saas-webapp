"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ProductsGrid } from "@/components/landing/ProductsGrid";
import { ValueSection } from "@/components/landing/ValueSection";
import { Testimonials } from "@/components/landing/Testimonials";

// New Components
import { FeaturesDeepDive } from "@/components/landing/FeaturesDeepDive";
import { IndustriesServed } from "@/components/landing/IndustriesServed";
import { IntegrationsStrip } from "@/components/landing/IntegrationsStrip";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { SignInModal } from "@/components/common/SignInModal";
import { SignUpModal } from "@/components/common/SignUpModal";
import { ForgotPasswordModal } from "@/components/common/ForgotPasswordModal";

function SignInHandler({ onOpenSignIn }: { onOpenSignIn: () => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("signin") === "true") {
      onOpenSignIn();
      window.history.replaceState({}, "", "/");
    }
  }, [searchParams, onOpenSignIn]);

  return null;
}

export default function Home() {
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [isForgotPasswordModalOpen, setIsForgotPasswordModalOpen] = useState(false);

  return (
    <>
      <Suspense fallback={null}>
        <SignInHandler onOpenSignIn={() => setIsSignInModalOpen(true)} />
      </Suspense>

      <div className="flex flex-col w-full relative overflow-x-hidden">
        {/* Top ambient glow orb */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-sky-500/10 rounded-full blur-[140px] -z-10 pointer-events-none opacity-40 mix-blend-screen" />

        <Hero />

        <LogoMarquee />

        <Reveal delay={0.2}>
          <Testimonials />
        </Reveal>

        <Reveal>
          <HowItWorks />
        </Reveal>

        <Reveal>
          <FeaturesDeepDive />
        </Reveal>

        <Reveal>
          <ProductsGrid />
        </Reveal>

        <Reveal>
          <IndustriesServed />
        </Reveal>

        <Reveal>
          <IntegrationsStrip />
        </Reveal>

        <Reveal>
          <ValueSection />
        </Reveal>

        <Reveal>
          <FAQ />
        </Reveal>

        <Reveal>
          <FinalCTA />
        </Reveal>
      </div>

      {/* Auth Modals */}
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