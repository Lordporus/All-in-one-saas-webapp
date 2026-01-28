import { ChevronDown } from "lucide-react";

export function FAQ() {
    const faqs = [
        {
            question: "How fast do I receive leads?",
            answer: "Instantly. Our system verifies and delivers leads in real-time as they are captured. You can check your dashboard or get notified via WhatsApp immediately."
        },
        {
            question: "Can I use my own WhatsApp number?",
            answer: "Yes, you can connect your existing WhatsApp Business API number, or we can help you procure a new one dedicated to automation."
        },
        {
            question: "Is setup included?",
            answer: "Absolutely. Our 'Done-For-You' plans include complete setup, flow design, and integration testing by our team."
        },
        {
            question: "Do you support multiple cities?",
            answer: "Yes, you can target and manage leads across multiple cities or regions from a single dashboard."
        },
        {
            question: "How do refunds work?",
            answer: "We offer a satisfaction guarantee. If the system doesn't perform as verified within the first 30 days, we'll work to fix it or offer a pro-rated refund."
        }
    ];

    return (
        <section className="py-24 container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-center mb-12">
                Frequently Asked Questions
            </h2>

            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="group border border-white/10 rounded-xl bg-white/5 overflow-hidden transition-all hover:bg-white/[0.07]">
                        <details className="group [&_summary::-webkit-details-marker]:hidden">
                            <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-lg font-medium text-slate-200">
                                <span>{faq.question}</span>
                                <span className="shrink-0 rounded-full bg-white/10 p-1.5 sm:p-3 transition duration-300 group-open:-rotate-180">
                                    <ChevronDown className="h-5 w-5 text-slate-400 group-hover:text-white" />
                                </span>
                            </summary>
                            <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                                <p>{faq.answer}</p>
                            </div>
                        </details>
                    </div>
                ))}
            </div>
        </section>
    );
}
