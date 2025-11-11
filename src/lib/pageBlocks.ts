/**
 * Page Block System - Flexible content structure for pages
 * Supports different content types: text, image, list, leader-profile, etc.
 */

export type PageBlock = 
    | TextBlock
    | ImageBlock
    | ListBlock
    | LeaderProfileBlock
    | ContactInfoBlock
    | ServiceTimeBlock
    | MapBlock;

export type TextBlock = {
    type: "text";
    id: string;
    content?: string; // HTML content (optional if file is provided)
    file?: string; // Optional path to HTML file relative to content/ directory
};

export type ImageBlock = {
    type: "image";
    id: string;
    url: string;
    alt: string;
    caption?: string;
};

export type ListBlock = {
    type: "list";
    id: string;
    title?: string;
    items: string[]; // Can be plain text or HTML
};

export type LeaderProfileBlock = {
    type: "leader-profile";
    id: string;
    name: string;
    role: string;
    photo?: string;
    bio: string;
};

export type ContactInfoBlock = {
    type: "contact-info";
    id: string;
    title?: string;
    phone?: string;
    email?: string;
    address?: string;
};

export type ServiceTimeBlock = {
    type: "service-time";
    id: string;
    title?: string;
    times: string[];
};

export type MapBlock = {
    type: "map";
    id: string;
    title?: string;
    address?: string; // If provided, use this. Otherwise use meeting location from settings
};

export type PageContent = {
    title: string;
    blocks: PageBlock[];
};

/**
 * Get default blocks for a page based on its slug
 */
export function getDefaultBlocks(slug: string): PageBlock[] {
    switch (slug) {
        case "leadership":
            return [
                {
                    type: "text",
                    id: "intro",
                    content: "<p>Our leadership team is dedicated to serving our congregation and community with wisdom, integrity, and love.</p>",
                },
                {
                    type: "leader-profile",
                    id: "leader-1",
                    name: "Pastor John Smith",
                    role: "Senior Pastor",
                    photo: "",
                    bio: "<p>Pastor John has been serving at Grace Community Church for over 10 years. He is passionate about teaching God's Word and building community.</p>",
                },
                {
                    type: "leader-profile",
                    id: "leader-2",
                    name: "Pastor Dave Johnson",
                    role: "Associate Pastor",
                    photo: "",
                    bio: "<p>Pastor Dave leads our worship and discipleship ministries. He has a heart for helping others grow in their faith.</p>",
                },
                {
                    type: "leader-profile",
                    id: "leader-3",
                    name: "Pastor Jim Davis",
                    role: "Associate Pastor",
                    photo: "",
                    bio: "<p>Pastor Jim has been a member of our church for 15 years and serves as an associate pastor, providing spiritual oversight and guidance.</p>",
                },
            ];

        case "about":
            return [
                {
                    type: "text",
                    id: "intro",
                    content: "<p>Welcome to our church community. We are dedicated to serving God and our community.</p><p>At Grace Community Church, we believe in making and maturing disciples of Jesus Christ through authentic worship, meaningful relationships, and faithful service.</p>",
                },
                {
                    type: "image",
                    id: "about-image",
                    url: "",
                    alt: "Church community",
                    caption: "",
                },
                {
                    type: "text",
                    id: "mission",
                    content: "<h2>Our Mission</h2><p>To make and mature disciples of Jesus Christ who love God and love others.</p>",
                },
            ];

        case "visit":
            return [
                {
                    type: "text",
                    id: "welcome",
                    content: "<p>We welcome visitors! Come as you are - you'll find a warm, friendly community ready to greet you.</p><p>Our services typically include worship through music, a message from God's Word, and time for prayer and fellowship.</p>",
                },
                {
                    type: "service-time",
                    id: "services",
                    title: "Service Times",
                    times: ["Sundays at 10:00 AM"],
                },
                {
                    type: "list",
                    id: "expect",
                    title: "What to Expect",
                    items: [
                        "Casual dress welcome",
                        "Children's programs available",
                        "Friendly community",
                        "Gospel-centered teaching",
                    ],
                },
                {
                    type: "map",
                    id: "location-map",
                    title: "Find Us",
                },
            ];

        case "beliefs":
            return [
                {
                    type: "text",
                    id: "intro",
                    content: "<p>At Grace Community Church, we hold to the core beliefs of the Christian faith as revealed in Scripture.</p>",
                },
                {
                    type: "list",
                    id: "core-beliefs",
                    title: "Core Beliefs",
                    items: [
                        "The Trinity - one God in three persons: Father, Son, and Holy Spirit",
                        "The inspiration and authority of Scripture",
                        "The deity of Christ, His virgin birth, sinless life, atoning death, bodily resurrection, and His return",
                        "Salvation by grace through faith in Jesus Christ",
                        "The church as the body of Christ",
                    ],
                },
            ];

        case "sermons":
            return [
                {
                    type: "text",
                    id: "intro",
                    content: "<p>Browse our library of sermons and teachings. We're working on making past sermons available online.</p>",
                },
            ];

        case "how-to-connect":
            return [
                {
                    type: "text",
                    id: "intro",
                    content: "<p>There are many ways to get involved and connect with our church community.</p>",
                },
                {
                    type: "list",
                    id: "ways",
                    title: "Ways to Connect",
                    items: [
                        "Join us for worship on Sundays",
                        "Attend a small group or Bible study",
                        "Serve in one of our ministry areas",
                        "Connect with us on social media",
                    ],
                },
                {
                    type: "contact-info",
                    id: "contact",
                    title: "Get in Touch",
                },
            ];

        default:
            return [
                {
                    type: "text",
                    id: "intro",
                    content: "<p>Content coming soon...</p>",
                },
            ];
    }
}

