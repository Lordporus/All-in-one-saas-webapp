import { Button } from "@/components/ui/Button";

interface CourseProps {
    title: string;
    description: string;
    image: string; // Placeholder or gradient
}

export function CourseCard({ title, description, image }: CourseProps) {
    return (
        <div className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-primary/50 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
            {/* Visual Placeholder */}
            <div className={`h-48 w-full ${image} group-hover:scale-105 transition-transform duration-500`} />

            <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-muted-foreground mb-8 flex-grow">{description}</p>
                <Button variant="outline" className="w-full mt-auto">
                    Learn More
                </Button>
            </div>
        </div>
    );
}
