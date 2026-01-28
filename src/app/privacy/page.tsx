
export default function PrivacyPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-background text-foreground">
            <div className="max-w-3xl mx-auto prose prose-invert">
                <h1 className="text-4xl font-bold font-display mb-8">Privacy Policy</h1>
                <p className="text-muted-foreground mb-8">Last Updated: January 2026</p>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                    <p className="text-slate-300">
                        Welcome to BuildWithPorus. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">2. Data We Collect</h2>
                    <p className="text-slate-300 mb-4">We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
                    <ul className="list-disc pl-6 space-y-2 text-slate-300">
                        <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                        <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                        <li><strong>Technical Data:</strong> includes internet protocol (IP) address, login data, browser type and version, time zone setting and location.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">3. How We Use Your Data</h2>
                    <p className="text-slate-300">
                        We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-slate-300 mt-4">
                        <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                        <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                        <li>Where we need to comply with a legal or regulatory obligation.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
                    <p className="text-slate-300">
                        We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">5. Contact Us</h2>
                    <p className="text-slate-300">
                        If you have any questions about this privacy policy or our privacy practices, please contact us at support@buildwithporus.com.
                    </p>
                </section>
            </div>
        </div>
    );
}
