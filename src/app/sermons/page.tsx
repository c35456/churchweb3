import { getSiteSettings } from "@/lib/site";
import { getPageContent } from "@/lib/pages";
import { getSermons } from "@/lib/strapi";
import PageBlocks from "@/components/PageBlocks";
import { BookOpen, Library, Music, Podcast, Play, Calendar, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const revalidate = 0; // No caching - always fetch fresh data

export default async function SermonsPage() {
    const settings = await getSiteSettings();
    const pageContent = await getPageContent("sermons");
    const sermons = await getSermons();
    const title = pageContent?.title || "Sermons";
    const blocks = pageContent?.blocks || [];
    
    // Use sermonsContent from page, fallback to settings for backward compatibility
    const sermonsContent = pageContent?.sermonsContent || settings?.sermons;
    // Use heroImage from page.heroImage (media field) first, fallback to sermonsContent.heroImage for backward compatibility
    const heroImage = pageContent?.heroImage || sermonsContent?.heroImage;
    // Debug: Check if heroImage exists and is not empty
    const hasHeroImage = heroImage && typeof heroImage === 'string' && heroImage.trim() !== "";

    return (
        <div className="w-full">
            {/* Hero Section with Background Image */}
            {hasHeroImage ? (
                <div className="relative w-full h-[50vh] min-h-[400px] max-h-[550px] overflow-hidden bg-muted -mt-20 pt-20">
                    <Image
                        src={heroImage}
                        alt="Pastor preaching"
                        fill
                        priority
                        quality={100}
                        sizes="100vw"
                        className="object-cover brightness-110"
                        style={{ 
                            objectPosition: 'center 30%',
                            imageRendering: 'auto'
                        }}
                        unoptimized={heroImage.startsWith('/uploads/')}
                    />
                    {/* Subtle overlay to brighten dark image */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20" />
                </div>
            ) : (
                /* Placeholder: No hero image uploaded */
                <div className="relative w-full h-[50vh] min-h-[350px] max-h-[500px] overflow-hidden bg-gradient-to-br from-card via-primary/5 to-secondary/5">
                    <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-4xl w-full">
                            <div className="relative w-full h-[40vh] min-h-[300px] max-h-[400px] rounded-2xl overflow-hidden border-2 border-dashed border-primary/40 bg-card flex items-center justify-center mb-6">
                                <div className="text-center p-8">
                                    <svg className="w-16 h-16 mx-auto text-primary/40 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-muted-foreground text-sm font-medium mb-1">Sermons Hero Image Placeholder</p>
                                    <p className="text-muted-foreground text-xs">Upload in admin settings (e.g., pastor preaching)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className={`rounded-2xl border-2 border-primary/70 bg-gradient-to-br from-card via-primary/8 via-accent/6 via-secondary/5 to-card p-8 sm:p-10 lg:p-12 ${hasHeroImage ? '-mt-20 sm:-mt-28 relative z-20 shadow-2xl' : 'mt-8'}`}>
                
                {/* Page Title */}
                <div className="mb-8 sm:mb-10">
                    {hasHeroImage ? (
                        <div className="flex items-center justify-center gap-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent/50 to-secondary rounded-xl blur-lg opacity-30"></div>
                                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-primary via-accent/60 to-secondary flex items-center justify-center shadow-lg">
                                    <BookOpen className="w-7 h-7 sm:w-8 sm:h-8 text-white" strokeWidth={2} />
                                </div>
                            </div>
                            <h1 className="font-cinzel text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
                                Sermons
                            </h1>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center gap-4">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent/50 to-secondary rounded-2xl blur-lg opacity-50"></div>
                                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary via-accent/60 to-secondary flex items-center justify-center transform rotate-[-3deg] shadow-xl">
                                    <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-white" strokeWidth={2} />
                                </div>
                            </div>
                            <h1 className="font-cinzel text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
                                {title}
                            </h1>
                        </div>
                    )}
                </div>
                
                {/* Sermon Links */}
                {sermonsContent && (sermonsContent.fullLibraryUrl || sermonsContent.spotifyUrl || sermonsContent.applePodcastsUrl) && (
                    <div className="mb-10">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            {/* Full Sermon Library */}
                            {sermonsContent.fullLibraryUrl && (
                                <Link
                                    href={sermonsContent.fullLibraryUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border-2 border-primary bg-primary text-white hover:bg-primary/90 hover:border-primary transition-all duration-200 shadow-md hover:shadow-lg"
                                >
                                    <Library className="w-5 h-5 text-white" strokeWidth={2} />
                                    <span className="text-sm font-semibold text-white transition-colors">
                                        Full Library
                                    </span>
                                </Link>
                            )}
                            
                            {/* Spotify */}
                            {sermonsContent.spotifyUrl && (
                                <Link
                                    href={sermonsContent.spotifyUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border-2 border-[#1DB954] bg-[#1DB954] text-white hover:bg-[#1ed760] hover:border-[#1ed760] transition-all duration-200 shadow-md hover:shadow-lg"
                                >
                                    <Music className="w-5 h-5 text-white" strokeWidth={2.5} />
                                    <span className="text-sm font-semibold text-white transition-colors">
                                        Spotify
                                    </span>
                                </Link>
                            )}
                            
                            {/* Apple Podcasts */}
                            {sermonsContent.applePodcastsUrl && (
                                <Link
                                    href={sermonsContent.applePodcastsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border-2 border-accent bg-accent text-white hover:bg-accent/90 hover:border-accent transition-all duration-200 shadow-md hover:shadow-lg"
                                >
                                    <Podcast className="w-5 h-5 text-white" strokeWidth={2} />
                                    <span className="text-sm font-semibold text-white transition-colors">
                                        Apple Podcasts
                                    </span>
                                </Link>
                            )}
                        </div>
                    </div>
                )}
                
                {/* Display sermons from Sermon collection type */}
                {sermons && sermons.length > 0 && (
                    <div className="my-10">
                        <h2 className="text-3xl font-bold text-foreground mb-6 text-center font-cinzel">Recent Sermons</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sermons.map((sermon, index) => (
                                <div
                                    key={index}
                                    className="group relative flex flex-col rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 overflow-hidden"
                                >
                                    {/* Sermon Image */}
                                    {sermon.image && (
                                        <div className="relative w-full h-48 overflow-hidden">
                                            <Image
                                                src={sermon.image}
                                                alt={sermon.title}
                                                fill
                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                unoptimized={sermon.image.startsWith('/uploads/') || sermon.image.startsWith('http://localhost:1337')}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                        </div>
                                    )}
                                    
                                    <div className="p-6 flex-1 flex flex-col">
                                        {/* Date and Speaker */}
                                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                                            {sermon.date && (
                                                <div className="flex items-center gap-1.5">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{new Date(sermon.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                </div>
                                            )}
                                            {sermon.speaker && (
                                                <div className="flex items-center gap-1.5">
                                                    <User className="w-4 h-4" />
                                                    <span>{sermon.speaker}</span>
                                                </div>
                                            )}
                                        </div>
                                        
                                        {/* Title */}
                                        <h3 className="text-xl font-bold text-foreground mb-2 font-cinzel line-clamp-2">
                                            {sermon.title}
                                        </h3>
                                        
                                        {/* Description */}
                                        {sermon.description && (
                                            <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                                                {sermon.description}
                                            </p>
                                        )}
                                        
                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {sermon.audioUrl && (
                                                <Link
                                                    href={sermon.audioUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                                                >
                                                    <Play className="w-4 h-4" />
                                                    Listen
                                                </Link>
                                            )}
                                            {sermon.videoUrl && (
                                                <Link
                                                    href={sermon.videoUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-primary text-primary text-sm font-semibold hover:bg-primary/10 transition-colors"
                                                >
                                                    <Play className="w-4 h-4" />
                                                    Watch
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                    
                                    {/* Featured Badge */}
                                    {sermon.featured && (
                                        <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold">
                                            Featured
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                <PageBlocks blocks={blocks} settings={settings} />
                </div>
            </div>
        </div>
    );
}

