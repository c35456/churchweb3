import { getSiteSettings } from "@/lib/site";

export const revalidate = 60;

export default async function PrivacyPage() {
    const settings = await getSiteSettings();

    return (
        <div className="w-full pt-24 sm:pt-28">
            <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
                <div className="rounded-2xl border-2 border-secondary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:px-10">
                    <div className="text-center mb-8">
                        <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                            Privacy Policy
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    
                    <div className="space-y-8 text-base text-foreground leading-relaxed max-w-4xl mx-auto">
                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Introduction</h2>
                            <p className="mb-4">
                                {settings.churchName} ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                            </p>
                            <p>
                                This website is built using Strapi CMS and Next.js. We are committed to maintaining the privacy and security of any information you provide to us.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Information We Collect</h2>
                            <p className="mb-3">We collect minimal information necessary to provide you with our services:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                                <li><strong>Contact Information:</strong> If you choose to contact us through our contact form, we may collect your name, email address, and any message you send us.</li>
                                <li><strong>Automatically Collected Information:</strong> Like most websites, we automatically collect certain information when you visit our site, including your IP address, browser type, device information, and pages you visit. This information is collected through standard web server logs and analytics tools.</li>
                                <li><strong>Cookies:</strong> We may use cookies and similar tracking technologies to enhance your browsing experience. You can control cookie preferences through your browser settings.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">How We Use Your Information</h2>
                            <p className="mb-3">We use the information we collect for the following purposes:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                                <li>To respond to your inquiries and provide customer support</li>
                                <li>To improve our website and user experience</li>
                                <li>To analyze website usage and trends</li>
                                <li>To ensure the security and integrity of our website</li>
                                <li>To comply with legal obligations</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Data Storage and Security</h2>
                            <p className="mb-4">
                                Your information is stored securely using Strapi CMS, which employs industry-standard security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Third-Party Services</h2>
                            <p className="mb-3">We may use third-party services that collect information used to identify you:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                                <li><strong>Church Center:</strong> If you interact with our Church Center forms or links, please review their privacy policy at <a href="https://www.churchcenter.com/privacy" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary font-medium underline decoration-2 underline-offset-4">churchcenter.com/privacy</a></li>
                                <li><strong>Analytics:</strong> We may use website analytics services to understand how visitors use our site. These services may use cookies and similar technologies.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Your Rights</h2>
                            <p className="mb-3">You have the right to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                                <li>Request access to the personal information we hold about you</li>
                                <li>Request correction of inaccurate or incomplete information</li>
                                <li>Request deletion of your personal information</li>
                                <li>Object to processing of your personal information</li>
                                <li>Request restriction of processing your personal information</li>
                                <li>Request transfer of your personal information</li>
                            </ul>
                            <p>
                                To exercise these rights, please contact us using the information provided in the Contact section below.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Children's Privacy</h2>
                            <p>
                                Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately so we can delete that information.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Changes to This Privacy Policy</h2>
                            <p>
                                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-cinzel text-2xl font-bold text-primary mb-4">Contact Us</h2>
                            <p className="mb-4">
                                If you have any questions about this Privacy Policy or our data practices, please contact us:
                            </p>
                            <div className="bg-primary/5 rounded-lg p-4 space-y-2">
                                <p className="font-semibold">{settings.churchName}</p>
                                {settings.meetingLocation && (
                                    <p className="text-muted-foreground">{settings.meetingLocation.split('\n')[0]}</p>
                                )}
                                {settings.phone && (
                                    <p className="text-muted-foreground">
                                        Phone: <a href={`tel:${settings.phone}`} className="text-secondary hover:text-primary font-medium underline decoration-2 underline-offset-4">{settings.phone}</a>
                                    </p>
                                )}
                                {settings.contactFormUrl && (
                                    <p className="text-muted-foreground">
                                        <a href={settings.contactFormUrl} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary font-medium underline decoration-2 underline-offset-4">
                                            Contact Us Online
                                        </a>
                                    </p>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

