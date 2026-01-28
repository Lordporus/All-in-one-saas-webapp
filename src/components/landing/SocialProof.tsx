export function SocialProof() {
    const logos = [
        { name: "Google", src: "Google" }, // Placeholder text if no svg
        { name: "Meta WhatsApp", src: "Meta" },
        { name: "Razorpay", src: "Razorpay" },
        { name: "Supabase", src: "Supabase" },
        { name: "Cloudflare", src: "Cloudflare" },
    ];

    return (
        <section className="w-full py-10 border-y border-white/5 bg-white/5 backdrop-blur-sm">
            <div className="container mx-auto px-4 text-center">
                <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">Trusted by modern growth teams</p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Replace with actual SVGs or Images later. Using text for placeholders as requested implies placeholders. */}
                    {logos.map((logo) => (
                        <div key={logo.name} className="text-xl md:text-2xl font-bold font-display text-white/50 hover:text-white transition-colors cursor-default">
                            {logo.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
