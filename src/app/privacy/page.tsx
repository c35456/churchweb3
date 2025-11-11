import { getSiteSettings } from "@/lib/site";

export const revalidate = 60;

export default async function PrivacyPage() {
    const settings = await getSiteSettings();

    return (
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
            <div className="rounded-2xl border-2 border-secondary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        Privacy Policy
                    </h1>
                </div>
                <div className="space-y-6 text-base text-foreground leading-relaxed">
                    <p>
                        {settings.churchName} is committed to protecting your privacy. This privacy policy explains how we collect, use, and protect your personal information.
                    </p>
                    <div className="space-y-5">
                        <section>
                            <h2 className="font-cinzel text-xl font-bold text-foreground mb-3 text-primary">Information We Collect</h2>
                            <p>We collect information that you provide to us directly, such as when you contact us or sign up for events.</p>
                        </section>
                        <section>
                            <h2 className="font-cinzel text-xl font-bold text-foreground mb-3 text-primary">How We Use Your Information</h2>
                            <p>We use your information to communicate with you, provide services, and improve our ministry.</p>
                        </section>
                        <section>
                            <h2 className="font-cinzel text-xl font-bold text-foreground mb-3 text-primary">Contact</h2>
                            <p>
                                If you have questions about this privacy policy, please contact us at{" "}
                                <a href={`mailto:${settings.email}`} className="text-secondary hover:text-primary font-medium underline decoration-2 underline-offset-4">
                                    {settings.email}
                                </a>
                                .
                            </p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

