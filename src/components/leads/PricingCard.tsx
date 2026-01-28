import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";
import Link from "next/link";

interface PricingProps {
    name: string;
    description: string;
    price: string;
    popular?: boolean;
    features: string[];
    onSelect?: () => void;
}

export function PricingCard({ name, description, price, popular, features, onSelect }: PricingProps) {
    return (
        <div className={`relative rounded-3xl p-8 border ${popular ? 'border-primary bg-primary/5 shadow-2xl shadow-primary/10' : 'border-white/10 bg-white/5'} flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:border-primary/50`}>
            {popular && (
                <span className="absolute -top-4 bg-primary text-background px-4 py-1 rounded-full text-sm font-bold shadow-lg shadow-primary/25">
                    Best Value
                </span>
            )}
            <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
            <div className="text-3xl font-bold text-white mb-6 font-display">
                {description}
            </div>
            <div className="text-2xl text-primary font-bold mb-8">
                {price}
            </div>

            <ul className="space-y-4 mb-8 w-full text-left">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start text-slate-300 text-sm">
                        <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                    </li>
                ))}
            </ul>

            <div className="w-full">
                <Button
                    onClick={onSelect}
                    className={`w-full ${popular ? '' : 'bg-white/10 hover:bg-white/20 hover:text-white border border-white/10'}`}
                    variant={popular ? "default" : "secondary"}
                >
                    Buy Now
                </Button>
            </div>
        </div>
    );
}
