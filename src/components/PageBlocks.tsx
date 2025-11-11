"use client";

import React from "react";
import Image from "next/image";
import { PageBlock } from "@/lib/pageBlocks";
import StatementOfFaithAccordion from "./StatementOfFaithAccordion";
import ContactEmailButton from "./ContactEmailButton";

type PageBlocksProps = {
    blocks: PageBlock[];
    settings?: {
        phone?: string;
        email?: string;
        churchOffice?: string;
        showChurchOffice?: boolean;
        meetingLocation?: string;
        showMeetingLocation?: boolean;
        serviceTime?: string;
    };
};

export default function PageBlocks({ blocks, settings }: PageBlocksProps) {
    // Separate leader profiles from other blocks
    const leaderBlocks: PageBlock[] = [];
    const otherBlocks: PageBlock[] = [];

    blocks.forEach((block) => {
        if (block.type === "leader-profile") {
            leaderBlocks.push(block);
        } else {
            otherBlocks.push(block);
        }
    });

    return (
        <div className="space-y-6">
            {otherBlocks.map((block) => {
                switch (block.type) {
                    case "text":
                        if (!block.content) return null;
                        // Check if this is the statement of faith block
                        const isStatementOfFaith = block.id === "statement-of-faith";
                        if (isStatementOfFaith) {
                            return (
                                <StatementOfFaithAccordion
                                    key={block.id}
                                    htmlContent={block.content}
                                />
                            );
                        }
                        return (
                            <div
                                key={block.id}
                                className="prose prose-lg dark:prose-invert max-w-none text-center mx-auto"
                                dangerouslySetInnerHTML={{ __html: block.content }}
                            />
                        );

                    case "image":
                        if (!block.url) return null;
                        return (
                            <figure key={block.id} className="my-6">
                                <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted">
                                    <Image
                                        src={block.url}
                                        alt={block.alt || ""}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                {block.caption && (
                                    <figcaption className="mt-2 text-sm text-muted-foreground text-center">
                                        {block.caption}
                                    </figcaption>
                                )}
                            </figure>
                        );

                    case "list":
                        return (
                            <div key={block.id} className="space-y-2">
                                {block.title && (
                                    <h3 className="text-2xl font-bold text-primary mb-6">{block.title}</h3>
                                )}
                                <ul className="list-disc list-inside space-y-2 text-lg text-foreground">
                                    {block.items.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        );

                    case "service-time":
                        return (
                            <div key={block.id} className="space-y-3">
                                {block.title && (
                                    <h3 className="text-2xl font-bold text-primary mb-6">{block.title}</h3>
                                )}
                                <div className="space-y-2 text-lg text-foreground">
                                    {block.times.map((time, index) => (
                                        <p key={index}>{time}</p>
                                    ))}
                                </div>
                            </div>
                        );

                    case "contact-info":
                        return (
                            <div key={block.id} className="space-y-4">
                                {block.title && (
                                    <h3 className="text-2xl font-bold text-primary mb-6">{block.title}</h3>
                                )}
                                <div className="space-y-3 text-lg text-foreground">
                                    {settings?.phone && (
                                        <p>
                                            <strong className="text-primary">Phone:</strong>{" "}
                                            <a
                                                href={`tel:${settings.phone}`}
                                                className="text-secondary hover:text-primary font-medium underline decoration-2 underline-offset-4"
                                            >
                                                {settings.phone}
                                            </a>
                                        </p>
                                    )}
                                    {settings?.email && (
                                        <p>
                                            <strong className="text-primary">Email:</strong>{" "}
                                            <ContactEmailButton email={settings.email} />
                                        </p>
                                    )}
                                    {settings?.showChurchOffice && settings?.churchOffice && (
                                        <p>
                                            <strong className="text-primary">Office:</strong> {settings.churchOffice}
                                        </p>
                                    )}
                                    {settings?.showMeetingLocation && settings?.meetingLocation && (
                                        <p>
                                            <strong className="text-primary">Meeting Location:</strong> {settings.meetingLocation}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );

                    case "map":
                        // Use block address if provided, otherwise fall back to meeting location from settings
                        const mapAddress = block.address || settings?.meetingLocation || "";
                        if (!mapAddress) return null;

                        // Create Google Maps embed URL (no API key required for embed)
                        const encodedAddress = encodeURIComponent(mapAddress);
                        const mapEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

                        return (
                            <div key={block.id} className="space-y-4">
                                {block.title && (
                                    <h3 className="text-2xl font-bold text-primary mb-6">{block.title}</h3>
                                )}
                                <div className="w-full h-96 rounded-lg overflow-hidden border-2 border-primary/40 bg-gradient-to-br from-muted via-primary/5 to-secondary/3 shadow-lg">
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        loading="lazy"
                                        allowFullScreen
                                        referrerPolicy="no-referrer-when-downgrade"
                                        src={mapEmbedUrl}
                                        title={block.title || "Location Map"}
                                    />
                                </div>
                                {mapAddress && (
                                    <p className="text-lg text-muted-foreground">
                                        <strong className="text-primary">Address:</strong> {mapAddress}
                                    </p>
                                )}
                            </div>
                        );

                    default:
                        return null;
                }
            })}

            {/* Render leader profiles in a beautiful grid layout */}
            {leaderBlocks.length > 0 && (() => {
                const leaderCount = leaderBlocks.length;
                // Determine grid columns based on number of leaders
                let gridCols = "grid-cols-1";
                let maxWidth = "max-w-md"; // Default for single leader
                
                if (leaderCount === 1) {
                    gridCols = "grid-cols-1";
                    maxWidth = "max-w-md mx-auto";
                } else if (leaderCount === 2) {
                    gridCols = "grid-cols-1 md:grid-cols-2";
                    maxWidth = "max-w-4xl mx-auto";
                } else if (leaderCount === 3) {
                    gridCols = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
                    maxWidth = "max-w-6xl mx-auto";
                } else {
                    // 4 or more: use responsive grid
                    gridCols = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
                    maxWidth = "max-w-6xl mx-auto";
                }
                
                return (
                    <div className="my-8">
                        <div className={`grid ${gridCols} gap-6 ${maxWidth}`}>
                            {leaderBlocks.map((block) => {
                                if (block.type !== "leader-profile") return null;
                                
                                return (
                                    <div
                                        key={block.id}
                                        className="group relative flex flex-col items-center text-center p-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
                                    >
                                        {/* Photo with elegant frame */}
                                        <div className="relative mb-6">
                                            <div className="relative w-56 h-56 mx-auto rounded-full overflow-hidden ring-4 ring-primary/20 ring-offset-4 ring-offset-card group-hover:ring-primary/40 transition-all duration-300">
                                                {block.photo ? (
                                                    <Image
                                                        src={block.photo}
                                                        alt={block.name || ""}
                                                        fill
                                                        className="object-cover"
                                                        style={{ objectPosition: 'center 25%' }}
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                                        <span className="text-4xl font-bold text-primary/60 font-cinzel">
                                                            {block.name?.charAt(0) || "?"}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                            {/* Decorative accent */}
                                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent rounded-full"></div>
                                        </div>

                                        {/* Name and Role */}
                                        <h3 className="text-2xl font-bold text-primary mb-2 font-cinzel">{block.name}</h3>
                                        <p className="text-lg font-semibold text-secondary mb-4">{block.role}</p>
                                        
                                        {/* Bio */}
                                        <div
                                            className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 text-left"
                                            dangerouslySetInnerHTML={{ __html: block.bio }}
                                        />

                                        {/* Subtle background gradient on hover */}
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })()}
        </div>
    );
}

