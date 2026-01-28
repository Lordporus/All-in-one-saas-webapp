import { Zap, TrendingUp, Bot, DollarSign, ArrowRight } from "lucide-react";

export function ValueSection() {
    const values = [
        {
            title: "Faster lead response",
            desc: "Engage leads within seconds, not hours.",
            metric: "Replies in <10s",
            icon: Zap
        },
        {
            title: "Higher close rates",
            desc: "Qualify prospects before you even speak.",
            metric: "+30% conversion lift",
            icon: TrendingUp
        },
        {
            title: "Zero manual inbox work",
            desc: "Let AI handle the initial back-and-forth.",
            metric: "Fully automated qualification",
            icon: Bot
        },
        {
            title: "Lower operational cost",
            desc: "Scale without adding more headcount.",
            metric: "Saves 40+ hrs/week",
            icon: DollarSign
        },
    ];

    return (
        <section className="py-24 bg-secondary/30 border-y border-white/5">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-12 md:mb-0">
                    <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6">
                        Why businesses choose <span className="text-primary">BuildWithPorus</span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        We bridge the gap between getting leads and closing deals with intelligent automation.
                    </p>
                </div>
                <div className="md:w-1/2 md:pl-16 flex flex-col gap-6">
                    <div className="grid gap-6">
                        {values.map((val) => (
                            <div
                                key={val.title}
                                className="group flex flex-col border-l-2 border-primary/30 pl-6 hover:border-primary transition-all duration-300 py-2 hover:pl-7 hover:shadow-[0_0_20px_rgba(var(--primary-rgb,139,92,246),0.15)] rounded-r-lg"
                            >
                                <div className="flex items-start gap-3 mb-2">
                                    <val.icon className="w-5 h-5 text-primary/70 group-hover:text-primary transition-colors mt-0.5 flex-shrink-0" />
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary/95 transition-colors">
                                            {val.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm mb-2">{val.desc}</p>
                                        <span className="inline-block px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-medium text-primary/90 group-hover:bg-primary/15 group-hover:border-primary/30 transition-all">
                                            {val.metric}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 pt-6 border-t border-white/5">
                        <a
                            href="#get-started"
                            className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors group"
                        >
                            <span className="text-base font-semibold">
                                Activate your AI receptionist in 5 minutes
                            </span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}