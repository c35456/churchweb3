import { getSiteSettings } from "@/lib/site";
import ContactEmailButton from "@/components/ContactEmailButton";

export const revalidate = 60;

export default async function ContactPage() {
    const settings = await getSiteSettings();

    return (
        <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
            <div className="rounded-2xl border-2 border-primary/70 bg-gradient-to-br from-card via-primary/8 via-accent/5 to-secondary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        Contact Us
                    </h1>
                </div>
                <div className="space-y-4">
                    <div>
                        <h2 className="font-cinzel text-2xl font-semibold text-foreground mb-4">Get in Touch</h2>
                        <div className="space-y-3 text-base text-foreground">
                            {(settings.showChurchOffice ?? true) && settings.churchOffice && (
                                <p>
                                    <strong className="text-primary">Church Office:</strong> {settings.churchOffice}
                                </p>
                            )}
                            {(settings.showMeetingLocation ?? true) && settings.meetingLocation && (
                                <p>
                                    <strong className="text-primary">Meeting Location:</strong> {settings.meetingLocation}
                                </p>
                            )}
                            {(!(settings.showChurchOffice ?? true) || !settings.churchOffice) && (!(settings.showMeetingLocation ?? true) || !settings.meetingLocation) && (
                                <p className="text-muted-foreground">Please configure church office and/or meeting location in admin settings.</p>
                            )}
                            <p>
                                <strong className="text-primary">Phone:</strong>{" "}
                                <a href={`tel:${settings.phone}`} className="text-secondary hover:text-primary font-medium underline decoration-2 underline-offset-4">
                                    {settings.phone}
                                </a>
                            </p>
                            <p>
                                <strong className="text-primary">Send us a message:</strong>{" "}
                                <ContactEmailButton formUrl={settings.contactFormUrl} />
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

