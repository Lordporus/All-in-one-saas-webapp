"use client";

export function FinalCTA() {
    return (
        <section className="py-32 relative overflow-hidden">
            {/* Background glow for CTA */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

            {/* Stripe pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

            <div className="container mx-auto px-4 text-center relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight mb-8">
                    Ready to automate your <br className="hidden md:block" />
                    <span className="text-primary">Business Growth?</span>
                </h2>

                <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
                    Join the future of business. Reduce costs, increase efficiency, and scale without adding headcount.
                </p>
            </div>
        </section >
    );
}
