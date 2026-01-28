
export default function RefundPolicyPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-background text-foreground">
            <div className="max-w-3xl mx-auto prose prose-invert">
                <h1 className="text-4xl font-bold font-display mb-8">Refund Policy</h1>
                <p className="text-muted-foreground mb-8">Last Updated: 21/01/2026</p>

                <p className="text-slate-300 mb-8">
                    At BuildWithPorus, we provide digital products and services including verified business leads, automation systems, and AI-driven solutions. Please read our refund policy carefully before making a purchase.
                </p>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">1. Digital Products & Services (Leads, Automation, AI Systems)</h2>
                    <p className="text-slate-300">
                        All purchases made on BuildWithPorus are for digital products and services. Once an order is confirmed and processing has started, refunds are not guaranteed, except under specific conditions mentioned below.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">2. Lead Purchase Refund Policy</h2>
                    <p className="text-slate-300 mb-4">Refunds for lead purchases are applicable only under the following conditions:</p>
                    <ul className="list-disc pl-6 space-y-2 text-slate-300">
                        <li>If the delivered leads are not matching the selected industry or city</li>
                        <li>If more than 20% of the leads are invalid or unreachable</li>
                        <li>If the leads are not delivered within the committed delivery timeline (usually 24 hours)</li>
                    </ul>
                    <p className="text-slate-300 mt-4 font-semibold">Important Notes:</p>
                    <ul className="list-disc pl-6 space-y-2 text-slate-300">
                        <li>Refund requests must be raised within 48 hours of lead delivery</li>
                        <li>A refund request must include clear proof (sample invalid numbers/emails)</li>
                        <li>Partial refunds may be issued depending on the issue severity</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">3. Non-Refundable Cases</h2>
                    <p className="text-slate-300 mb-4">Refunds will NOT be provided in the following cases:</p>
                    <ul className="list-disc pl-6 space-y-2 text-slate-300">
                        <li>Change of mind after purchase</li>
                        <li>Business results not achieved (sales, conversions, ROI)</li>
                        <li>Incorrect expectations about lead performance</li>
                        <li>User provided incorrect industry/city details</li>
                        <li>Orders already delivered as per specification</li>
                        <li>Custom or specially curated lead orders</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">4. Custom Orders</h2>
                    <p className="text-slate-300">
                        All custom lead orders or custom automation requests are strictly non-refundable, as they are tailored specifically for the buyer.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">5. Automation / WhatsApp Bot Services</h2>
                    <p className="text-slate-300 mb-4">
                        Setup fees and monthly subscriptions are non-refundable once the service is activated.
                    </p>
                    <p className="text-slate-300">
                        If a technical issue from our side prevents service activation, a pro-rated refund may be considered.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">6. Refund Processing</h2>
                    <ul className="list-disc pl-6 space-y-2 text-slate-300">
                        <li>Approved refunds will be processed within 5–7 business days</li>
                        <li>Refunds will be issued to the original payment method only</li>
                        <li>Payment gateway charges (if any) are non-refundable</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">7. How to Request a Refund</h2>
                    <p className="text-slate-300 mb-2">To request a refund, contact us at:</p>
                    <p className="text-primary font-medium mb-4">support@buildwithporus.com</p>
                    <p className="text-slate-300 mb-2">Include:</p>
                    <ul className="list-disc pl-6 space-y-2 text-slate-300">
                        <li>Order ID</li>
                        <li>Registered email & phone number</li>
                        <li>Reason for refund</li>
                        <li>Supporting proof (if applicable)</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">8. Policy Updates</h2>
                    <p className="text-slate-300">
                        BuildWithPorus reserves the right to update or modify this refund policy at any time without prior notice. Changes will be effective immediately upon posting on this page.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">9. Contact</h2>
                    <p className="text-slate-300">
                        For any questions regarding this policy, please contact:
                    </p>
                    <p className="text-primary font-medium mt-2">hello@buildwithporus.com</p>
                </section>
            </div>
        </div>
    );
}
