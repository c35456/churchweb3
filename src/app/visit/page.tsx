import { getSiteSettings } from "@/lib/site";
import { getPageContent } from "@/lib/pages";
import PageBlocks from "@/components/PageBlocks";
import Image from "next/image";
import { Clock, MapPin, Heart, Users, Baby, Phone, Mail, ArrowRight, Sparkles, Calendar } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

export default async function VisitPage() {
    const settings = await getSiteSettings();
    const pageContent = await getPageContent("visit");
    const title = pageContent?.title || "Plan Your Visit";
    const blocks = pageContent?.blocks || [];
    const visitContent = pageContent?.visitContent || settings?.visit;

    // Find specific blocks
    const imageBlock = blocks.find(block => block.type === "image");
    const serviceTimeBlock = blocks.find(block => block.type === "service-time");
    const otherBlocks = blocks.filter(block => block.type !== "image" && block.type !== "service-time");

    // Extract location from settings
    const location = settings?.meetingLocation || "";
    const locationLines = location.split('\n').filter(line => line.trim());

    return (
        <div className="w-full">
            {/* Hero Image Section */}
            {(visitContent?.photo || (imageBlock && imageBlock.url)) ? (
                <div className="relative w-full h-[50vh] min-h-[400px] max-h-[600px] overflow-hidden">
                    <Image
                        src={visitContent?.photo || imageBlock.url}
                        alt={imageBlock?.alt || "Church gathering"}
                        fill
                        priority
                        className="object-cover"
                        unoptimized={(visitContent?.photo || imageBlock.url)?.startsWith('/uploads/')}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/50 to-background/80 dark:from-background/85 dark:via-background/60 dark:to-background/90" />
                    {imageBlock?.caption && (
                        <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/95 to-transparent p-6 text-foreground text-base font-semibold z-10">
                            {imageBlock.caption}
                        </figcaption>
                    )}
                </div>
            ) : (
                <div className="relative w-full h-[40vh] min-h-[300px] max-h-[450px] overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 via-secondary/5 to-primary/10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.1),transparent_50%)]"></div>
                </div>
            )}

            {/* Title and Intro Section */}
            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center gap-4 mb-8">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent/50 to-secondary rounded-full blur-xl opacity-50"></div>
                            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-primary via-accent/60 to-secondary flex items-center justify-center transform rotate-[-3deg] shadow-2xl">
                                <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-white" strokeWidth={2} />
                            </div>
                        </div>
                        <h1 className="font-cinzel text-4xl font-bold bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl drop-shadow-sm">
                            {title}
                        </h1>
                    </div>
                    
                    <p className="text-xl sm:text-2xl text-foreground leading-relaxed mb-16 max-w-3xl mx-auto font-medium">
                        {visitContent?.whatToExpect?.intro || "We're so glad you're considering visiting us! Here's everything you need to know to plan your visit."}
                    </p>

                        {/* Essential Information - Dynamic Layout */}
                        <div className="space-y-10 mb-16 max-w-6xl mx-auto">
                            {/* Primary Info Row - Time & Location */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                                {/* Service Time - Larger Card */}
                                {(serviceTimeBlock?.times && serviceTimeBlock.times.length > 0) && (
                                    <div className="group relative bg-gradient-to-br from-card via-primary/12 to-secondary/10 rounded-2xl border-2 border-primary/50 p-8 hover:border-primary/80 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <div className="relative">
                                            <div className="flex items-center gap-4 mb-5">
                                                <div className="relative flex-shrink-0">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                                                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                                                        <Clock className="w-7 h-7 text-white" strokeWidth={2.5} />
                                                    </div>
                                                </div>
                                                <h3 className="text-lg font-bold text-primary font-cinzel">Service Time</h3>
                                            </div>
                                            <div className="space-y-2">
                                                {serviceTimeBlock.times.map((time: string, index: number) => (
                                                    <p key={index} className="text-xl font-bold text-foreground">{time}</p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Location - Larger Card */}
                                {location && (
                                    <div className="group relative bg-gradient-to-br from-card via-secondary/12 to-primary/10 rounded-2xl border-2 border-primary/50 p-8 hover:border-primary/80 hover:shadow-xl hover:shadow-secondary/20 hover:-translate-y-1 transition-all duration-300">
                                        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <div className="relative">
                                            <div className="flex items-center gap-4 mb-5">
                                                <div className="relative flex-shrink-0">
                                                    <div className="absolute inset-0 bg-gradient-to-br from-secondary to-primary rounded-full blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                                                    <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                                                        <MapPin className="w-7 h-7 text-white" strokeWidth={2.5} />
                                                    </div>
                                                </div>
                                                <h3 className="text-lg font-bold text-primary font-cinzel">Location</h3>
                                            </div>
                                            <div className="space-y-2">
                                                {locationLines.map((line, index) => (
                                                    <p key={index} className="text-base font-semibold text-foreground leading-relaxed">{line}</p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Quick Info Bar - Combined Simple Info */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 p-6 lg:p-8 bg-gradient-to-br from-card via-accent/8 via-primary/5 to-secondary/5 rounded-2xl border-2 border-primary/40">
                                <div className="flex items-center gap-3">
                                    <div className="relative flex-shrink-0">
                                        <div className="absolute inset-0 bg-gradient-to-br from-accent to-primary rounded-full blur opacity-30"></div>
                                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center shadow-md">
                                            <Heart className="w-6 h-6 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-primary uppercase tracking-wide mb-1">What to Wear</p>
                                        <p className="text-sm font-semibold text-foreground leading-relaxed">{visitContent?.quickInfo?.whatToWear || "Come as you are"}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="relative flex-shrink-0">
                                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur opacity-30"></div>
                                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md">
                                            <Users className="w-6 h-6 text-white" strokeWidth={2.5} />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-primary uppercase tracking-wide mb-1">Kids Welcome</p>
                                        <p className="text-sm font-semibold text-foreground leading-relaxed">{visitContent?.quickInfo?.kidsWelcome || "Children's Ministry Available"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                </div>

                {/* Main Content - Balanced Layout */}
                <div className="max-w-6xl mx-auto mb-16">
                    {/* Sunday Worship Section */}
                    {visitContent?.whatToExpect?.sundayWorship && (
                        <div className="mb-12">
                            <div className="group relative bg-gradient-to-br from-card via-primary/12 via-accent/6 to-secondary/8 rounded-2xl border-2 border-primary/50 p-8 lg:p-10 shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-2xl"></div>
                                <div className="relative">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-1 h-10 bg-gradient-to-b from-primary via-accent to-secondary rounded-full"></div>
                                        <h2 className="text-2xl lg:text-3xl font-bold text-primary font-cinzel">
                                            {visitContent.whatToExpect.sundayWorship.title}
                                        </h2>
                                    </div>
                                    <div className="prose prose-lg max-w-none text-foreground">
                                        <p className="leading-relaxed text-base lg:text-lg font-medium">{visitContent.whatToExpect.sundayWorship.description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Two Column Layout for Balance */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                        {/* Left Column - What to Expect */}
                        {visitContent?.whatToExpect?.atGathering && (
                            <div className="group relative bg-gradient-to-br from-card via-secondary/12 via-accent/6 to-primary/8 rounded-2xl border-2 border-primary/50 p-8 lg:p-10 shadow-xl hover:shadow-2xl hover:shadow-secondary/10 transition-all duration-300">
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-2xl"></div>
                                <div className="relative">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-1 h-10 bg-gradient-to-b from-secondary via-accent to-primary rounded-full"></div>
                                        <h2 className="text-2xl lg:text-3xl font-bold text-primary font-cinzel">
                                            {visitContent.whatToExpect.atGathering.title}
                                        </h2>
                                    </div>
                                    <p className="text-lg lg:text-xl text-foreground mb-6 font-medium leading-relaxed">
                                        {visitContent.whatToExpect.atGathering.intro}
                                    </p>
                                    
                                    {visitContent.whatToExpect.atGathering.points && (
                                        <div className="space-y-4">
                                            {visitContent.whatToExpect.atGathering.points.map((point: string, index: number) => (
                                                <div key={index} className="group/item flex items-start gap-4 p-5 bg-gradient-to-br from-card via-primary/8 via-accent/4 to-secondary/6 rounded-xl border border-primary/30 hover:border-primary/60 hover:shadow-lg transition-all duration-300">
                                                    <div className="flex-shrink-0 relative mt-0.5">
                                                        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur opacity-40 group-hover/item:opacity-60 transition-opacity"></div>
                                                        <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center shadow-md">
                                                            <Sparkles className="w-4 h-4 text-white" strokeWidth={2.5} />
                                                        </div>
                                                    </div>
                                                    <p className="text-foreground leading-relaxed text-base font-medium flex-1">{point}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Right Column - Contact Information */}
                        <div className="group relative bg-gradient-to-br from-card via-primary/12 via-accent/6 to-secondary/8 rounded-2xl border-2 border-primary/50 p-8 lg:p-10 shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
                            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl"></div>
                            <div className="relative">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-1 h-10 bg-gradient-to-b from-accent via-primary to-secondary rounded-full"></div>
                                    <h2 className="text-2xl lg:text-3xl font-bold text-primary font-cinzel">Questions? Get in Touch</h2>
                                </div>
                                <div className="space-y-4">
                                    {(settings?.phone || settings?.email) && (
                                        <div className="space-y-3">
                                            {settings.phone && (
                                                <Link 
                                                    href={`tel:${settings.phone}`}
                                                    className="group/link flex items-center gap-4 p-5 bg-gradient-to-br from-card via-primary/10 via-accent/5 to-secondary/6 rounded-xl border border-primary/30 hover:border-primary/60 hover:shadow-lg transition-all duration-300"
                                                >
                                                    <div className="relative flex-shrink-0">
                                                        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur opacity-40 group-hover/link:opacity-60 transition-opacity"></div>
                                                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
                                                            <Phone className="w-6 h-6 text-white" strokeWidth={2.5} />
                                                        </div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Phone</div>
                                                        <div className="text-lg font-bold text-foreground group-hover/link:text-primary transition-colors">
                                                            {settings.phone}
                                                        </div>
                                                    </div>
                                                    <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all" />
                                                </Link>
                                            )}
                                            
                                            {settings.email && (
                                                <Link 
                                                    href={`mailto:${settings.email}`}
                                                    className="group/link flex items-center gap-4 p-5 bg-gradient-to-br from-card via-secondary/10 via-accent/5 to-primary/6 rounded-xl border border-primary/30 hover:border-primary/60 hover:shadow-lg transition-all duration-300"
                                                >
                                                    <div className="relative flex-shrink-0">
                                                        <div className="absolute inset-0 bg-gradient-to-br from-secondary to-primary rounded-full blur opacity-40 group-hover/link:opacity-60 transition-opacity"></div>
                                                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-md">
                                                            <Mail className="w-6 h-6 text-white" strokeWidth={2.5} />
                                                        </div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Email</div>
                                                        <div className="text-lg font-bold text-foreground group-hover/link:text-primary transition-colors break-all">
                                                            {settings.email}
                                                        </div>
                                                    </div>
                                                    <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all" />
                                                </Link>
                                            )}
                                        </div>
                                    )}
                                    
                                    <div className="pt-5 mt-5 border-t-2 border-primary/30">
                                        <p className="text-foreground text-base leading-relaxed font-medium">
                                            {visitContent?.contactMessage || "We'd love to answer any questions you have before your visit. Feel free to reach out—we're here to help!"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Page Blocks with enhanced styling */}
                {otherBlocks.length > 0 && (
                    <div className="relative rounded-3xl border-2 border-primary/50 bg-gradient-to-br from-card via-accent/10 via-secondary/8 to-card p-10 sm:p-12 lg:p-16 shadow-2xl">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.05),transparent_70%)] rounded-3xl"></div>
                        <div className="relative">
                            <PageBlocks blocks={otherBlocks} settings={settings} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

