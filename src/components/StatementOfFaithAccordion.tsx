"use client";

import React, { useState, useMemo } from "react";

type Section = {
    id: string;
    title: string;
    content: string;
};

type StatementOfFaithAccordionProps = {
    htmlContent: string;
};

export default function StatementOfFaithAccordion({ htmlContent }: StatementOfFaithAccordionProps) {
    const [openSections, setOpenSections] = useState<Set<string>>(new Set());

    // Parse HTML to extract sections
    const sections = useMemo(() => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlContent, "text/html");
        const sectionElements = doc.querySelectorAll(".statement-of-faith > section");

        const parsedSections: Section[] = [];
        sectionElements.forEach((sectionEl) => {
            const id = sectionEl.getAttribute("id") || "";
            const h2 = sectionEl.querySelector("h2");
            const title = h2?.textContent || "";
            
            // Get all content inside the section except the h2 (we'll render it ourselves)
            const contentWrapper = document.createElement("div");
            contentWrapper.innerHTML = sectionEl.innerHTML;
            const h2Clone = contentWrapper.querySelector("h2");
            if (h2Clone) {
                h2Clone.remove();
            }
            const content = contentWrapper.innerHTML;

            if (id && title) {
                parsedSections.push({ id, title, content });
            }
        });

        return parsedSections;
    }, [htmlContent]);

    const toggleSection = (id: string) => {
        setOpenSections((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    return (
        <div className="statement-of-faith-accordion space-y-3">
            {sections.map((section) => {
                const isOpen = openSections.has(section.id);
                return (
                    <div
                        key={section.id}
                        className="border border-primary/30 rounded-lg overflow-hidden bg-gradient-to-br from-card via-primary/8 to-secondary/5 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-md"
                    >
                        <button
                            onClick={() => toggleSection(section.id)}
                            className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-gradient-to-r hover:from-primary/10 hover:via-secondary/5 hover:to-primary/5 transition-colors"
                        >
                            <h3 className="text-xl font-bold text-primary font-cinzel flex-1">
                                {section.title}
                            </h3>
                            <svg
                                className={`w-5 h-5 text-primary transition-transform flex-shrink-0 ${
                                    isOpen ? "rotate-180" : ""
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>
                        {isOpen && (
                            <div
                                className="px-5 pb-5 prose prose-lg dark:prose-invert max-w-none text-left statement-of-faith-content"
                                dangerouslySetInnerHTML={{ __html: section.content }}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}

