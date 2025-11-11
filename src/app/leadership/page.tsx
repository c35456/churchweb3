import { getPageContent } from "@/lib/pages";
import { getLeaders } from "@/lib/strapi";
import Image from "next/image";

export const revalidate = 60;

export default async function LeadershipPage() {
    const pageContent = await getPageContent("leadership");
    const leaders = await getLeaders();
    const title = pageContent?.title || "Leadership";

    return (
        <div className="mx-auto max-w-7xl px-3 py-3 sm:px-4 lg:px-6">
            <div className="rounded-2xl border-2 border-secondary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-8">
                    <h1 className="font-cinzel text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                </div>
                
                {/* Display leaders from Leader collection type */}
                {leaders && leaders.length > 0 ? (
                    <div className="my-8">
                        {(() => {
                            const leaderCount = leaders.length;
                            // Determine grid columns based on number of leaders
                            let gridCols = "grid-cols-1";
                            let maxWidth = "max-w-md"; // Default for single leader
                            
                            if (leaderCount === 1) {
                                gridCols = "grid-cols-1";
                                maxWidth = "max-w-md";
                            } else if (leaderCount === 2) {
                                gridCols = "md:grid-cols-2";
                                maxWidth = "max-w-4xl";
                            } else if (leaderCount === 3) {
                                gridCols = "md:grid-cols-3";
                                maxWidth = "max-w-6xl";
                            } else {
                                gridCols = "md:grid-cols-2 lg:grid-cols-3";
                                maxWidth = "max-w-6xl mx-auto";
                            }
                            
                            return (
                                <div className={`grid ${gridCols} gap-6 ${maxWidth} mx-auto`}>
                                    {leaders.map((leader, index) => (
                                        <div
                                            key={index}
                                            className="group relative flex flex-col items-center text-center p-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
                                        >
                                            {/* Photo with elegant frame */}
                                            <div className="relative mb-6">
                                                {leader.photo ? (
                                                    <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300 shadow-xl">
                                                        <Image
                                                            src={leader.photo}
                                                            alt={leader.name}
                                                            fill
                                                            className="object-cover"
                                                            sizes="(max-width: 640px) 128px, 160px"
                                                            unoptimized={leader.photo.startsWith('/uploads/') || leader.photo.startsWith('http://localhost:1337')}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center ring-4 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300">
                                                        <span className="text-4xl font-bold text-primary/60">
                                                            {leader.name.charAt(0).toUpperCase()}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                            
                                            {/* Name */}
                                            <h3 className="text-2xl font-bold text-foreground mb-2 font-cinzel">
                                                {leader.name}
                                            </h3>
                                            
                                            {/* Role */}
                                            {leader.role && (
                                                <p className="text-lg font-semibold text-primary mb-4">
                                                    {leader.role}
                                                </p>
                                            )}
                                            
                                            {/* Bio */}
                                            {leader.bio && (
                                                <div 
                                                    className="text-sm text-muted-foreground leading-relaxed prose prose-sm dark:prose-invert max-w-none"
                                                    dangerouslySetInnerHTML={{ __html: leader.bio }}
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            );
                        })()}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">No leaders found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

