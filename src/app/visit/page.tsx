import { getSiteSettings } from "@/lib/site";
import { getPageContent } from "@/lib/pages";
import Image from "next/image";
import { Clock, MapPin, Heart, Users, BookOpen, Coffee, ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import ContactEmailButton from "@/components/ContactEmailButton";

export const revalidate = 60;

export default async function VisitPage() {
    const settings = await getSiteSettings();
    const pageContent = await getPageContent("visit");
    const title = pageContent?.title || "Plan Your Visit to Grace Community Church";

    // Use exact address for Google Maps
    const address = "420 Godshall Rd, Souderton PA 18964";
    
    // Google Maps embed URL
    const encodedAddress = encodeURIComponent(address);
    const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
    const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

    return (
        <div className="w-full pt-24 sm:pt-28">
            <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 lg:px-6">
                <div className="rounded-2xl border-2 border-primary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:p-10">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="font-cinzel text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                            {title}
                        </h1>
                        <p className="text-lg sm:text-xl text-foreground leading-relaxed max-w-3xl mx-auto">
                            We're thrilled you're considering joining us! At Grace Community Church, we're a welcoming family of believers passionate about growing closer to Jesus together. Whether you're new to faith, exploring church for the first time, or looking for a spiritual home, you'll find a warm, relaxed atmosphere where everyone belongs. We can't wait to meet you!
                        </p>
                    </div>

                    {/* Service Details */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold text-primary mb-6 font-cinzel text-center">Service Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {/* Service Time */}
                            <div className="group relative bg-gradient-to-br from-card via-primary/12 to-secondary/10 rounded-2xl border-2 border-primary/50 p-8 hover:border-primary/80 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="relative flex-shrink-0">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-lg opacity-40"></div>
                                        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-xl">
                                            <Clock className="w-7 h-7 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-primary font-cinzel">Sunday Worship Service</h3>
                                </div>
                                <p className="text-xl font-bold text-foreground mb-2">Begins at 10:00 AM</p>
                                <p className="text-base text-muted-foreground">
                                    Our service is the heart of our community—a time to worship God through singing, prayer, and Bible teaching. After the service, stick around in "The Hub" for soft pretzels, snacks, and coffee. It's the perfect chance to connect with others!
                                </p>
                            </div>

                            {/* Location */}
                            <div className="group relative bg-gradient-to-br from-card via-secondary/12 to-primary/10 rounded-2xl border-2 border-primary/50 p-8 hover:border-primary/80 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="relative flex-shrink-0">
                                        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-primary rounded-full blur-lg opacity-40"></div>
                                        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-xl">
                                            <MapPin className="w-7 h-7 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-primary font-cinzel">Location</h3>
                                </div>
                                <p className="text-lg font-semibold text-foreground mb-2">Dock Mennonite Academy, EC-8 Campus</p>
                                <p className="text-base text-foreground leading-relaxed">
                                    420 Godshall Road<br />
                                    Souderton, PA 18964
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* What to Expect */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold text-primary mb-6 font-cinzel text-center">What to Expect</h2>
                        <p className="text-lg text-foreground mb-8 text-center max-w-3xl mx-auto">
                            No matter who you are or where you're from, expect a genuine welcome the moment you walk through our doors!
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Casual & Comfortable */}
                            <div className="group relative bg-gradient-to-br from-card via-primary/8 via-accent/4 to-secondary/6 rounded-xl border border-primary/30 p-6 hover:border-primary/60 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-start gap-4">
                                    <div className="relative flex-shrink-0 mt-1">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur opacity-40"></div>
                                        <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center shadow-md">
                                            <Heart className="w-5 h-5 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-primary mb-2 font-cinzel">Come As You Are</h3>
                                        <p className="text-foreground leading-relaxed">
                                            Dress however you feel comfortable—whether that's casual jeans and sneakers or your Sunday best. We welcome everyone just as they are, focusing on hearts rather than appearances.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Christ-Centered Worship */}
                            <div className="group relative bg-gradient-to-br from-card via-secondary/8 via-accent/4 to-primary/6 rounded-xl border border-primary/30 p-6 hover:border-primary/60 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-start gap-4">
                                    <div className="relative flex-shrink-0 mt-1">
                                        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-accent to-primary rounded-full blur opacity-40"></div>
                                        <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-secondary via-accent to-primary flex items-center justify-center shadow-md">
                                            <Coffee className="w-5 h-5 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-primary mb-2 font-cinzel">Christ-Centered Worship</h3>
                                        <p className="text-foreground leading-relaxed">
                                            A joyful blend of contemporary songs and timeless hymns, all pointing to Jesus—whether written 300 years ago or last month.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Family-Friendly Structure */}
                            <div className="group relative bg-gradient-to-br from-card via-primary/8 via-accent/4 to-secondary/6 rounded-xl border border-primary/30 p-6 hover:border-primary/60 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-start gap-4">
                                    <div className="relative flex-shrink-0 mt-1">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur opacity-40"></div>
                                        <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center shadow-md">
                                            <Users className="w-5 h-5 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-primary mb-2 font-cinzel">Family-Friendly Structure</h3>
                                        <p className="text-foreground leading-relaxed mb-3">
                                            We start together as families for worship through song. Then, kids head to our safe, nurturing Children's Ministry (led by trained volunteers) for age-appropriate Bible lessons about Jesus. Adults remain for inspiring, Bible-based preaching that's clear, relevant, and practical for everyday life.
                                        </p>
                                        <p className="text-sm text-muted-foreground italic leading-relaxed border-l-2 border-primary/30 pl-3">
                                            Note: On the first and fifth Sundays of each month, children remain in the service with their families.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Biblical Teaching */}
                            <div className="group relative bg-gradient-to-br from-card via-secondary/8 via-accent/4 to-primary/6 rounded-xl border border-primary/30 p-6 hover:border-primary/60 hover:shadow-lg transition-all duration-300">
                                <div className="flex items-start gap-4">
                                    <div className="relative flex-shrink-0 mt-1">
                                        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-accent to-primary rounded-full blur opacity-40"></div>
                                        <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-secondary via-accent to-primary flex items-center justify-center shadow-md">
                                            <BookOpen className="w-5 h-5 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-primary mb-2 font-cinzel">Biblical Teaching</h3>
                                        <p className="text-foreground leading-relaxed">
                                            Straightforward messages from Scripture that speak to real life—equipping you to know God and live boldly for Him.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Personal Connection */}
                        <div className="mt-6 group relative bg-gradient-to-br from-card via-primary/12 via-accent/6 to-secondary/8 rounded-xl border-2 border-primary/50 p-6 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-start gap-4">
                                <div className="relative flex-shrink-0 mt-1">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur-lg opacity-40"></div>
                                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center shadow-md">
                                        <Heart className="w-6 h-6 text-white" strokeWidth={2.5} />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-primary mb-2 font-cinzel">Personal Connection</h3>
                                    <p className="text-lg text-foreground leading-relaxed">
                                        After service, pastors and prayer team members are available to pray with you, answer questions, or simply chat. No pressure, just care.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Section */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold text-primary mb-6 font-cinzel text-center">Need Directions or More Info?</h2>
                        <div className="bg-gradient-to-br from-card via-primary/8 via-accent/4 to-secondary/6 rounded-xl border-2 border-primary/50 p-6 sm:p-8">
                            <div className="w-full h-96 rounded-lg overflow-hidden border-2 border-primary/40 bg-gradient-to-br from-muted via-primary/5 to-secondary/3 shadow-lg mb-4">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                    src={mapEmbedUrl}
                                    title="Grace Community Church Location"
                                />
                            </div>
                            <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
                                <Link
                                    href={googleMapsLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative inline-flex items-center justify-center gap-3 overflow-hidden bg-gradient-to-r from-primary via-[hsl(var(--gold-accent))] to-secondary text-white font-bold rounded-xl px-8 py-4 text-lg shadow-2xl shadow-primary/40 transition-all duration-300 hover:scale-110 hover:shadow-3xl hover:shadow-[hsl(var(--gold-accent))]/60 hover:-translate-y-1 active:scale-[0.98] before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/25 before:to-white/0 before:translate-x-[-100%] before:transition-transform before:duration-700 hover:before:translate-x-[100%]"
                                >
                                    <MapPin className="w-6 h-6 relative z-10" />
                                    <span className="relative z-10">Get Directions</span>
                                    <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1 relative z-10" />
                                </Link>
                                <Link
                                    href="https://gcchurchpa.churchcenter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative inline-flex items-center justify-center gap-3 overflow-hidden bg-gradient-to-r from-secondary via-[hsl(var(--gold-accent))] to-primary text-white font-bold rounded-xl px-8 py-4 text-lg shadow-2xl shadow-secondary/40 transition-all duration-300 hover:scale-110 hover:shadow-3xl hover:shadow-[hsl(var(--gold-accent))]/60 hover:-translate-y-1 active:scale-[0.98] before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/0 before:via-white/25 before:to-white/0 before:translate-x-[-100%] before:transition-transform before:duration-700 hover:before:translate-x-[100%]"
                                >
                                    <Calendar className="w-6 h-6 relative z-10" />
                                    <span className="relative z-10">Explore Our Online Hub</span>
                                    <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1 relative z-10" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="mb-12">
                        <div className="bg-gradient-to-br from-card via-primary/12 via-accent/6 to-secondary/8 rounded-xl border-2 border-primary/50 p-8 hover:shadow-xl transition-all duration-300">
                            <h2 className="text-2xl font-bold text-primary mb-6 font-cinzel text-center">Questions?</h2>
                            <div className="space-y-4 max-w-2xl mx-auto">
                                {settings?.phone && (
                                    <div className="flex items-center justify-center gap-4">
                                        <div className="relative flex-shrink-0">
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur opacity-40"></div>
                                            <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
                                                <Clock className="w-6 h-6 text-white" strokeWidth={2.5} />
                                            </div>
                                        </div>
                                        <Link 
                                            href={`tel:${settings.phone}`}
                                            className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                                        >
                                            Call us at {settings.phone}
                                        </Link>
                                    </div>
                                )}
                                <div className="flex items-center justify-center gap-4">
                                    <div className="relative flex-shrink-0">
                                        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-primary rounded-full blur opacity-40"></div>
                                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-md">
                                            <Heart className="w-6 h-6 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <div className="text-lg font-semibold text-foreground">
                                        <ContactEmailButton formUrl={settings?.contactFormUrl} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Closing Message */}
                    <div className="text-center bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 rounded-xl border-2 border-primary/30 p-8">
                        <h2 className="text-3xl font-bold text-primary mb-4 font-cinzel">We're Saving a Seat for You!</h2>
                        <p className="text-lg text-foreground mb-6 leading-relaxed">
                            Your first visit is all about feeling at home. Come as you are—we're excited to worship with you this Sunday at 10:00 AM. See you soon!
                        </p>
                        <blockquote className="text-xl italic text-primary font-medium border-l-4 border-primary/50 pl-6 max-w-2xl mx-auto">
                            "Come to me, all who labor and are heavy laden, and I will give you rest." – Matthew 11:28
                        </blockquote>
                    </div>
                </div>
            </div>
        </div>
    );
}
