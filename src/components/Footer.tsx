import Link from 'next/link';

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-background py-12">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold font-display text-white">BuildWithPorus</span>
                </div>
                <div className="flex gap-6 text-sm text-muted-foreground">
                    <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
                    <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
                    <Link href="/refund-policy" className="hover:text-primary transition-colors">Refund Policy</Link>
                    <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
                    <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                </div>
                <div className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} BuildWithPorus. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
