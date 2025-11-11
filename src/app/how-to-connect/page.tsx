import { getPageContent } from "@/lib/pages";
import { Users, Baby, GraduationCap, UserCircle, CheckCircle2 } from "lucide-react";

export const revalidate = 0; // No caching - always fetch fresh data

export default async function HowToConnectPage() {
    const pageContent = await getPageContent("how-to-connect");
    const title = pageContent?.title || "How to Connect";
    const connectContent = pageContent?.connectContent;

    return (
        <div className="mx-auto max-w-7xl px-3 py-3 sm:px-4 lg:px-6 pt-24 sm:pt-28">
            <div className="rounded-2xl border-2 border-secondary/70 bg-gradient-to-br from-card via-secondary/8 via-accent/5 to-primary/5 p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-12">
                    <h1 className="font-cinzel text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-accent via-secondary to-primary bg-clip-text text-transparent sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                </div>
                
                {/* Main Content */}
                <div className="max-w-4xl mx-auto space-y-12 prose prose-lg dark:prose-invert max-w-none">
                    {/* Welcome Section */}
                    {connectContent && (
                        <>
                            <div className="text-center space-y-6">
                                <p className="text-2xl sm:text-3xl lg:text-4xl text-foreground leading-relaxed font-medium">
                                    {connectContent.welcome || 'Welcome to Grace Community Church—where faith is lived out in community and every person is valued.'}
                                </p>
                                <p className="text-lg sm:text-xl text-foreground leading-relaxed">
                                    {connectContent.intro || 'Our name reflects our conviction: the local church is meant to be more than a weekly gathering. It is a family of believers journeying together, supporting one another in faith, hope, and love. If you\'re seeking meaningful relationships and a place to grow spiritually, we invite you to join us.'}
                                </p>
                            </div>

                            {/* Care Groups Section */}
                            {connectContent.careGroups && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 mb-4">
                                        <Users className="w-8 h-8 text-primary" strokeWidth={2} />
                                        <h2 className="text-3xl font-bold text-primary font-cinzel m-0">{connectContent.careGroups.title}</h2>
                                    </div>
                                    <p className="text-lg text-foreground leading-relaxed">
                                        {connectContent.careGroups.description}
                                    </p>
                                </div>
                            )}

                            {/* Getting Involved Section */}
                            {connectContent.gettingInvolved && (
                                <div className="space-y-4">
                                    <h2 className="text-3xl font-bold text-primary font-cinzel">{connectContent.gettingInvolved.title}</h2>
                                    {connectContent.gettingInvolved.items && (
                                        <ul className="space-y-3 list-none pl-0">
                                            {connectContent.gettingInvolved.items.map((item: string, index: number) => (
                                                <li key={index} className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" strokeWidth={2} />
                                                    <span className="text-lg text-foreground">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}

                            {/* Children's Ministry */}
                            {connectContent.children && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 mb-4">
                                        <Baby className="w-8 h-8 text-primary" strokeWidth={2} />
                                        <h2 className="text-3xl font-bold text-primary font-cinzel m-0">{connectContent.children.title}</h2>
                                    </div>
                                    <p className="text-lg text-foreground leading-relaxed">
                                        {connectContent.children.description}
                                    </p>
                                </div>
                            )}

                            {/* Youth */}
                            {connectContent.youth && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 mb-4">
                                        <GraduationCap className="w-8 h-8 text-primary" strokeWidth={2} />
                                        <h2 className="text-3xl font-bold text-primary font-cinzel m-0">{connectContent.youth.title}</h2>
                                    </div>
                                    <p className="text-lg text-foreground leading-relaxed">
                                        {connectContent.youth.description}
                                    </p>
                                </div>
                            )}

                            {/* Men's & Women's Ministry */}
                            {connectContent.mensWomensMinistry && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 mb-4">
                                        <UserCircle className="w-8 h-8 text-primary" strokeWidth={2} />
                                        <h2 className="text-3xl font-bold text-primary font-cinzel m-0">{connectContent.mensWomensMinistry.title}</h2>
                                    </div>
                                    <p className="text-lg text-foreground leading-relaxed">
                                        {connectContent.mensWomensMinistry.description}
                                    </p>
                                </div>
                            )}

                            {/* Closing Message */}
                            {connectContent.closing && (
                                <div className="text-center pt-8">
                                    <p className="text-xl sm:text-2xl text-foreground leading-relaxed font-medium">
                                        {connectContent.closing}
                                    </p>
                                </div>
                            )}
                        </>
                    )}
                    
                    {/* Fallback content if connectContent is not available */}
                    {!connectContent && (
                        <>
                            <div className="text-center space-y-6">
                                <p className="text-2xl sm:text-3xl lg:text-4xl text-foreground leading-relaxed font-medium">
                                    Welcome to Grace Community Church—where faith is lived out in community and every person is valued.
                                </p>
                                <p className="text-lg sm:text-xl text-foreground leading-relaxed">
                                    Our name reflects our conviction: the local church is meant to be more than a weekly gathering. It is a family of believers journeying together, supporting one another in faith, hope, and love. If you're seeking meaningful relationships and a place to grow spiritually, we invite you to join us.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <Users className="w-8 h-8 text-primary" strokeWidth={2} />
                                    <h2 className="text-3xl font-bold text-primary font-cinzel m-0">Care Groups</h2>
                                </div>
                                <p className="text-lg text-foreground leading-relaxed">
                                    A great way to begin is by visiting one of our Care Groups—the heart of our church life. These small gatherings meet regularly in homes for fellowship, prayer, worship, and practical study of Scripture. It's where authentic connections are formed and lives are shared.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-3xl font-bold text-primary font-cinzel">Getting involved is straightforward:</h2>
                                <ul className="space-y-3 list-none pl-0">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" strokeWidth={2} />
                                        <span className="text-lg text-foreground">Attend a Sunday morning service</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" strokeWidth={2} />
                                        <span className="text-lg text-foreground">Participate in a community outreach</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" strokeWidth={2} />
                                        <span className="text-lg text-foreground">Join a Care Group</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" strokeWidth={2} />
                                        <span className="text-lg text-foreground">Explore The Bridge Course, a 10-week introduction to the Christian faith in a relaxed setting</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-primary mt-1 flex-shrink-0" strokeWidth={2} />
                                        <span className="text-lg text-foreground">Or connect with one of our pastors—we're here to listen and help</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <Baby className="w-8 h-8 text-primary" strokeWidth={2} />
                                    <h2 className="text-3xl font-bold text-primary font-cinzel m-0">Children's Ministry</h2>
                                </div>
                                <p className="text-lg text-foreground leading-relaxed">
                                    We are deeply committed to our children's ministry. Each Sunday, dedicated volunteers guide children in knowing God, worshiping Him, and growing in character and obedience to His Word.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <GraduationCap className="w-8 h-8 text-primary" strokeWidth={2} />
                                    <h2 className="text-3xl font-bold text-primary font-cinzel m-0">Youth</h2>
                                </div>
                                <p className="text-lg text-foreground leading-relaxed">
                                    Our youth are equipped and encouraged to live with purpose, prepared to make a lasting impact for Christ's kingdom.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <UserCircle className="w-8 h-8 text-primary" strokeWidth={2} />
                                    <h2 className="text-3xl font-bold text-primary font-cinzel m-0">Men's & Women's Ministry</h2>
                                </div>
                                <p className="text-lg text-foreground leading-relaxed">
                                    Through dedicated events and discipleship groups, men and women have opportunities to deepen their faith and build supportive relationships with others on the same path.
                                </p>
                            </div>

                            <div className="text-center pt-8">
                                <p className="text-xl sm:text-2xl text-foreground leading-relaxed font-medium">
                                    You are warmly welcome here—just as you are. We look forward to walking alongside you.
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

