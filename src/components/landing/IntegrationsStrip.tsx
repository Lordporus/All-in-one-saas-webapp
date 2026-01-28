import { Database, CreditCard, MessageCircle, FileSpreadsheet, Workflow } from "lucide-react";

export function IntegrationsStrip() {
    const integrations = [
        { name: "Supabase", icon: Database },
        { name: "Razorpay", icon: CreditCard },
        { name: "WhatsApp API", icon: MessageCircle },
        { name: "Google Sheets", icon: FileSpreadsheet },
        { name: "n8n", icon: Workflow },
    ];

    return (
        <section className="py-12 bg-white/[0.02] border-y border-white/5 overflow-hidden">
            <div className="container mx-auto px-4">
                <p className="sr-only">Integrations</p>
                <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
                    <div className="flex animate-marquee hover:pause-marquee gap-12 pr-12">
                        {integrations.map((item, index) => (
                            <div key={`${item.name}-1-${index}`} className="flex items-center gap-2 group flex-shrink-0">
                                <item.icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
                                <span className="text-xl font-bold text-slate-400 group-hover:text-white transition-colors whitespace-nowrap">
                                    {item.name}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex animate-marquee hover:pause-marquee gap-12 pr-12" aria-hidden="true">
                        {integrations.map((item, index) => (
                            <div key={`${item.name}-2-${index}`} className="flex items-center gap-2 group flex-shrink-0">
                                <item.icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
                                <span className="text-xl font-bold text-slate-400 group-hover:text-white transition-colors whitespace-nowrap">
                                    {item.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}