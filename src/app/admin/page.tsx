"use client";

import React, { useState, useEffect } from "react";
import { PageContent, PageBlock } from "@/lib/pageBlocks";
import MarkdownEditor from "@/components/MarkdownEditor";
import { 
    Settings, Save, Upload, Check, X, ChevronUp, ChevronDown, Trash2, 
    Plus, Church, Palette, Image as ImageIcon, MapPin, Clock, Users, 
    Mail, Phone, Globe, FileText, Link as LinkIcon, Search, Eye,
    Building, MessageSquare, Facebook, Instagram, Youtube, FileImage
} from "lucide-react";

type AdminTab = "general" | "branding" | "contact" | "social" | "seo" | "pages";

export default function AdminPage() {
    const [settings, setSettings] = useState({
        churchName: "",
        tagline: "",
        serviceTime: "",
        heroText: "",
        primaryColor: "#1d4ed8",
        secondaryColor: "#fbbf24",
        accentColor: "#A17D5D",
        logo: "",
        heroBg: "",
        heroImages: [] as string[],
        showChurchNameInNavbar: false,
        churchOffice: "",
        showChurchOffice: true,
        meetingLocation: "",
        showMeetingLocation: true,
        phone: "",
        email: "",
        social: {
            facebook: "",
            showFacebook: true,
            instagram: "",
            showInstagram: true,
            youtube: "",
            showYouTube: true,
        },
        metadata: {
            title: "",
            description: "",
            keywords: "",
            ogImage: "",
            ogType: "website",
            twitterCard: "summary_large_image",
            author: "",
            robots: "index, follow",
        },
        about: "",
        sermons: {
            fullLibraryUrl: "",
            spotifyUrl: "",
            applePodcastsUrl: "",
        },
        connect: {
            heroImage: "",
            communityImage: "",
            images: {
                image1: "",
                image2: "",
                image3: "",
            },
        },
        visit: {
            photo: "",
            whatToExpect: {
                intro: "",
                sundayWorship: {
                    title: "",
                    description: "",
                },
                atGathering: {
                    title: "",
                    intro: "",
                    points: [] as string[],
                },
            },
            quickInfo: {
                whatToWear: "Come as you are",
                kidsWelcome: "Children's Ministry Available",
            },
            contactMessage: "We'd love to answer any questions you have before your visit. Feel free to reach out—we're here to help!",
        },
    });
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [uploading, setUploading] = useState<string | null>(null);
    const [pages, setPages] = useState<Record<string, PageContent>>({});
    const [savingPages, setSavingPages] = useState(false);
    const [savedPages, setSavedPages] = useState(false);
    const [activePageTab, setActivePageTab] = useState<string>("about");
    const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>("general");
    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
        colors: true,
        images: true,
        hero: true,
        locations: true,
        contact: true,
        social: true,
        metadata: true,
    });

    useEffect(() => {
        fetch("/api/settings")
            .then(res => res.json())
            .then(data => setSettings(data))
            .catch(err => console.error("Failed to load settings:", err));
        
        fetch("/api/pages")
            .then(res => res.json())
            .then(data => setPages(data || {}))
            .catch(err => console.error("Failed to load pages:", err));
    }, []);

    const handleInputChange = (field: string, value: string | boolean | string[]) => {
        if (field.startsWith("social.")) {
            const socialField = field.split(".")[1];
            setSettings(prev => ({
                ...prev,
                social: {
                    ...prev.social,
                    [socialField]: value,
                },
            }));
        } else if (field.startsWith("metadata.")) {
            const metadataField = field.split(".")[1];
            setSettings(prev => ({
                ...prev,
                metadata: {
                    ...prev.metadata || {},
                    [metadataField]: value,
                },
            }));
        } else if (field.startsWith("visit.")) {
            const parts = field.split(".");
            if (parts.length === 2) {
                // Simple visit field (e.g., "visit.photo")
                const visitField = parts[1];
                setSettings(prev => ({
                    ...prev,
                    visit: {
                        ...prev.visit || {},
                        [visitField]: value,
                    },
                }));
            } else if (parts[1] === "whatToExpect") {
                // Nested whatToExpect fields
                if (parts.length === 3) {
                    // visit.whatToExpect.intro
                    const whatToExpectField = parts[2];
                    setSettings(prev => ({
                        ...prev,
                        visit: {
                            ...prev.visit || {},
                            whatToExpect: {
                                ...(prev.visit?.whatToExpect || {}),
                                [whatToExpectField]: value,
                            },
                        },
                    }));
                } else if (parts[2] === "sundayWorship") {
                    // visit.whatToExpect.sundayWorship.title or .description
                    const sundayWorshipField = parts[3];
                    setSettings(prev => ({
                        ...prev,
                        visit: {
                            ...prev.visit || {},
                            whatToExpect: {
                                ...(prev.visit?.whatToExpect || {}),
                                sundayWorship: {
                                    ...(prev.visit?.whatToExpect?.sundayWorship || {}),
                                    [sundayWorshipField]: value,
                                },
                            },
                        },
                    }));
                } else if (parts[2] === "atGathering") {
                    // visit.whatToExpect.atGathering.title, .intro, or .points
                    const atGatheringField = parts[3];
                    setSettings(prev => ({
                        ...prev,
                        visit: {
                            ...prev.visit || {},
                            whatToExpect: {
                                ...(prev.visit?.whatToExpect || {}),
                                atGathering: {
                                    ...(prev.visit?.whatToExpect?.atGathering || {}),
                                    [atGatheringField]: value,
                                },
                            },
                        },
                    }));
                }
            } else if (parts[1] === "quickInfo") {
                // visit.quickInfo.whatToWear or .kidsWelcome
                const quickInfoField = parts[2];
                setSettings(prev => ({
                    ...prev,
                    visit: {
                        ...prev.visit || {},
                        quickInfo: {
                            ...(prev.visit?.quickInfo || {}),
                            [quickInfoField]: value,
                        },
                    },
                }));
            } else if (parts[1] === "contactMessage") {
                setSettings(prev => ({
                    ...prev,
                    visit: {
                        ...prev.visit || {},
                        contactMessage: value as string,
                    },
                }));
            }
        } else if (field.startsWith("sermons.")) {
            const sermonsField = field.split(".")[1];
            setSettings(prev => ({
                ...prev,
                sermons: {
                    ...prev.sermons || {},
                    [sermonsField]: value,
                },
            }));
        } else if (field.startsWith("connect.")) {
            const parts = field.split(".");
            if (parts.length === 3 && parts[1] === "images") {
                // Handle connect.images.image1, image2, image3
                const imageKey = parts[2] as 'image1' | 'image2' | 'image3';
                setSettings(prev => ({
                    ...prev,
                    connect: {
                        ...prev.connect || {},
                        images: {
                            ...(prev.connect?.images || { image1: "", image2: "", image3: "" }),
                            [imageKey]: value,
                        },
                    },
                }));
            } else if (parts.length === 2) {
                // Handle connect.heroImage, connect.communityImage
                const connectField = parts[1];
                setSettings(prev => ({
                    ...prev,
                    connect: {
                        ...prev.connect || {},
                        [connectField]: value,
                    },
                }));
            }
        } else {
            setSettings(prev => ({ ...prev, [field]: value }));
        }
    };

    const handleFileUpload = async (field: string, file: File) => {
        setUploading(field);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("fieldName", field);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (data.url) {
                let updatedSettings;
                if (field.startsWith("visit.")) {
                    const visitField = field.split(".")[1];
                    updatedSettings = {
                        ...settings,
                        visit: {
                            ...settings.visit || {},
                            [visitField]: data.url,
                        },
                    };
                } else if (field.startsWith("sermons.")) {
                    const sermonsField = field.split(".")[1];
                    updatedSettings = {
                        ...settings,
                        sermons: {
                            ...settings.sermons || {},
                            [sermonsField]: data.url,
                        },
                    };
                } else if (field.startsWith("connect.")) {
                    const parts = field.split(".");
                    if (parts.length === 3 && parts[1] === "images") {
                        // Handle connect.images.image1, image2, image3
                        const imageKey = parts[2] as 'image1' | 'image2' | 'image3';
                        updatedSettings = {
                            ...settings,
                            connect: {
                                ...settings.connect || {},
                                images: {
                                    ...(settings.connect?.images || { image1: "", image2: "", image3: "" }),
                                    [imageKey]: data.url,
                                },
                            },
                        };
                    } else {
                        // Handle connect.heroImage, connect.communityImage
                        const connectField = parts[1];
                        updatedSettings = {
                            ...settings,
                            connect: {
                                ...settings.connect || {},
                                [connectField]: data.url,
                            },
                        };
                    }
                } else if (field === "heroImages") {
                    // Add to heroImages array
                    updatedSettings = {
                        ...settings,
                        heroImages: [...(settings.heroImages || []), data.url],
                    };
                } else {
                    updatedSettings = { ...settings, [field]: data.url };
                }
                
                // Update state
                setSettings(updatedSettings);
                
                // Auto-save to settings.json
                try {
                    await fetch("/api/settings", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(updatedSettings),
                    });
                } catch (saveErr) {
                    console.error("Auto-save failed:", saveErr);
                }
            }
        } catch (err) {
            console.error("Upload failed:", err);
        } finally {
            setUploading(null);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setSaved(false);
        try {
            const res = await fetch("/api/settings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(settings),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch (err) {
            console.error("Save failed:", err);
        } finally {
            setSaving(false);
        }
    };

    const toggleSection = (section: string) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const handlePageTitleChange = (pageSlug: string, title: string) => {
        setPages(prev => ({
            ...prev,
            [pageSlug]: {
                ...(prev[pageSlug] || { title: "", blocks: [] }),
                title,
            },
        }));
    };

    const handleBlockChange = (pageSlug: string, blockId: string, updates: Partial<PageBlock>) => {
        setPages(prev => {
            const page = prev[pageSlug] || { title: "", blocks: [] };
            const blocks = page.blocks.map(block => 
                block.id === blockId ? { ...block, ...updates } as PageBlock : block
            );
            return {
                ...prev,
                [pageSlug]: { ...page, blocks },
            };
        });
    };

    const handleBlockAdd = (pageSlug: string, type: PageBlock["type"]) => {
        const newBlock: PageBlock = {
            type,
            id: `${type}-${Date.now()}`,
            ...(type === "text" ? { content: "<p></p>" } : {}),
            ...(type === "image" ? { url: "", alt: "", caption: "" } : {}),
            ...(type === "list" ? { title: "", items: [""] } : {}),
            ...(type === "leader-profile" ? { name: "", role: "", photo: "", bio: "<p></p>" } : {}),
            ...(type === "contact-info" ? { title: "" } : {}),
            ...(type === "service-time" ? { title: "", times: [""] } : {}),
            ...(type === "map" ? { title: "", address: "" } : {}),
        };
        
        setPages(prev => {
            const page = prev[pageSlug] || { title: "", blocks: [] };
            return {
                ...prev,
                [pageSlug]: {
                    ...page,
                    blocks: [...page.blocks, newBlock],
                },
            };
        });
    };

    const handleBlockRemove = (pageSlug: string, blockId: string) => {
        if (!confirm("Are you sure you want to delete this block?")) return;
        setPages(prev => {
            const page = prev[pageSlug] || { title: "", blocks: [] };
            return {
                ...prev,
                [pageSlug]: {
                    ...page,
                    blocks: page.blocks.filter(block => block.id !== blockId),
                },
            };
        });
    };

    const handleBlockMove = (pageSlug: string, blockId: string, direction: "up" | "down") => {
        setPages(prev => {
            const page = prev[pageSlug] || { title: "", blocks: [] };
            const index = page.blocks.findIndex(b => b.id === blockId);
            if (index === -1) return prev;
            
            const newIndex = direction === "up" ? index - 1 : index + 1;
            if (newIndex < 0 || newIndex >= page.blocks.length) return prev;
            
            const blocks = [...page.blocks];
            [blocks[index], blocks[newIndex]] = [blocks[newIndex], blocks[index]];
            
            return {
                ...prev,
                [pageSlug]: { ...page, blocks },
            };
        });
    };

    const handleSavePages = async () => {
        setSavingPages(true);
        setSavedPages(false);
        try {
            const res = await fetch("/api/pages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ pages }),
            });
            if (res.ok) {
                setSavedPages(true);
                setTimeout(() => setSavedPages(false), 3000);
            }
        } catch (err) {
            console.error("Save pages failed:", err);
        } finally {
            setSavingPages(false);
        }
    };

    const pageSlugs = [
        { slug: "home", label: "Home" },
        { slug: "about", label: "About" },
        { slug: "visit", label: "Plan Your Visit" },
        { slug: "beliefs", label: "Beliefs" },
        { slug: "sermons", label: "Sermons" },
        { slug: "leadership", label: "Leadership" },
        { slug: "how-to-connect", label: "How to Connect" },
        { slug: "contact", label: "Contact" },
        { slug: "events", label: "Events" },
        { slug: "give", label: "Give" },
        { slug: "ministries", label: "Ministries" },
        { slug: "groups", label: "Small Groups" },
        { slug: "privacy", label: "Privacy Policy" },
    ];

    const adminTabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
        { id: "general", label: "General", icon: <Church className="w-4 h-4" /> },
        { id: "branding", label: "Branding", icon: <Palette className="w-4 h-4" /> },
        { id: "contact", label: "Contact", icon: <MapPin className="w-4 h-4" /> },
        { id: "social", label: "Social Media", icon: <LinkIcon className="w-4 h-4" /> },
        { id: "seo", label: "SEO", icon: <Search className="w-4 h-4" /> },
        { id: "pages", label: "Pages", icon: <FileText className="w-4 h-4" /> },
    ];

    const SectionCard = ({ 
        title, 
        icon, 
        children, 
        sectionKey,
        defaultExpanded = true 
    }: { 
        title: string; 
        icon?: React.ReactNode;
        children: React.ReactNode;
        sectionKey: string;
        defaultExpanded?: boolean;
    }) => {
        const isExpanded = expandedSections[sectionKey] ?? defaultExpanded;
    return (
            <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
                <button
                    onClick={() => toggleSection(sectionKey)}
                    className="w-full px-6 py-4 bg-muted/50 hover:bg-muted/70 transition-colors flex items-center justify-between"
                >
                    <div className="flex items-center gap-3">
                        {icon && <span className="text-primary">{icon}</span>}
                        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                    </div>
                    {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                </button>
                {isExpanded && (
                    <div className="p-6 space-y-4">
                        {children}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-primary/10 rounded-lg">
                                <Settings className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-foreground font-cinzel">Site Administration</h1>
                                <p className="text-muted-foreground">Manage your church website content and settings</p>
                            </div>
                        </div>
                        {activeAdminTab !== "pages" && (
                        <button
                            onClick={handleSave}
                            disabled={saving}
                                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium shadow-md"
                            >
                                {saving ? (
                                    <>
                                        <Upload className="w-4 h-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        Save Settings
                                    </>
                                )}
                        </button>
                        )}
                        {activeAdminTab === "pages" && (
                            <button
                                onClick={handleSavePages}
                                disabled={savingPages}
                                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium shadow-md"
                            >
                                {savingPages ? (
                                    <>
                                        <Upload className="w-4 h-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        Save Pages
                                    </>
                                )}
                            </button>
                        )}
                    </div>

                    {/* Success Message */}
                    {(saved || savedPages) && (
                        <div className="mb-4 p-4 bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400 rounded-lg flex items-center gap-2">
                            <Check className="w-5 h-5" />
                            <span className="font-medium">{activeAdminTab === "pages" ? "Pages saved!" : "Settings saved!"}</span>
                        </div>
                    )}

                    {/* Tab Navigation */}
                    <div className="flex flex-wrap gap-2 border-b border-border">
                        {adminTabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveAdminTab(tab.id)}
                                className={`px-4 py-3 font-medium transition-colors flex items-center gap-2 border-b-2 ${
                                    activeAdminTab === tab.id
                                        ? "border-primary text-primary"
                                        : "border-transparent text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                    <div className="space-y-6">
                    {/* General Tab */}
                    {activeAdminTab === "general" && (
                        <div className="space-y-6">
                            {/* Welcome Message */}
                            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <Church className="w-5 h-5 text-primary" />
                                    Getting Started
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Fill out your basic church information below. This will appear throughout your website, including the homepage, footer, and contact pages.
                                </p>
                            </div>

                            <SectionCard title="Basic Church Information" icon={<Church className="w-5 h-5" />} sectionKey="info">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-foreground mb-2">
                                            Church Name
                                        </label>
                                        <input
                                            type="text"
                                            value={settings.churchName}
                                            onChange={e => handleInputChange("churchName", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                                            placeholder="Grace Community Church"
                                        />
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            Your church's official name. This appears in the website header, page titles, and footer.
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-semibold text-foreground mb-2">
                                            Church Tagline or Mission Statement
                                        </label>
                                        <textarea
                                            value={settings.tagline}
                                            onChange={e => handleInputChange("tagline", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                                            rows={3}
                                            placeholder="Making and Maturing Disciples of Jesus Christ"
                                        />
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            A short phrase that describes your church's mission or vision. This appears under your church name on the homepage.
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-semibold text-foreground mb-2">
                                            Service Time
                                        </label>
                                        <input
                                            type="text"
                                            value={settings.serviceTime}
                                            onChange={e => handleInputChange("serviceTime", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                                            placeholder="Sundays at 10:00 AM"
                                        />
                                        <p className="mt-2 text-sm text-muted-foreground">
                                            When does your church meet? (e.g., "Sundays at 10:00 AM" or "Sundays at 9:00 AM & 11:00 AM")
                                        </p>
                                    </div>
                                    
                                    <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                                        <div className="flex items-start gap-3">
                                            <input
                                                type="checkbox"
                                                id="showChurchName"
                                                checked={settings.showChurchNameInNavbar || false}
                                                onChange={e => handleInputChange("showChurchNameInNavbar", e.target.checked)}
                                                className="w-5 h-5 text-primary border-input rounded focus:ring-primary mt-0.5"
                                            />
                                            <div className="flex-1">
                                                <label htmlFor="showChurchName" className="text-sm font-medium text-foreground cursor-pointer block mb-1">
                                                    Show church name in the navigation bar
                                                </label>
                                                <p className="text-xs text-muted-foreground">
                                                    When enabled, your church name will appear next to the logo at the top of every page. Leave unchecked if you prefer just the logo.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </SectionCard>

                            <SectionCard title="About Your Church" icon={<FileText className="w-5 h-5" />} sectionKey="about">
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                        Brief Church Description
                                    </label>
                                    <textarea
                                        value={settings.about}
                                        onChange={e => handleInputChange("about", e.target.value)}
                                        className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-base"
                                        rows={6}
                                        placeholder="We are a family of believers committed to loving God and loving people..."
                                    />
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        A few sentences describing your church. This appears on the About page and may be used in other places throughout the site.
                                    </p>
                                </div>
                            </SectionCard>
                        </div>
                    )}

                    {/* Branding Tab */}
                    {activeAdminTab === "branding" && (
                        <div className="space-y-6">
                            {/* Welcome Message */}
                            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <Palette className="w-5 h-5 text-primary" />
                                    Customize Your Website's Appearance
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Choose colors that match your church's branding, upload your logo, and customize the homepage hero section.
                                </p>
                            </div>

                            <SectionCard title="Website Colors" icon={<Palette className="w-5 h-5" />} sectionKey="colors">
                                <p className="text-sm text-muted-foreground mb-6">
                                    These colors determine the look and feel of your website. Click the color boxes to pick colors, or type in a color code if you know it.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="p-4 bg-muted/30 rounded-lg">
                                        <label className="block text-sm font-semibold text-foreground mb-3">
                                            Primary Color
                                        </label>
                                        <div className="flex items-center gap-3 mb-2">
                                            <input
                                                type="color"
                                                value={settings.primaryColor}
                                                onChange={e => handleInputChange("primaryColor", e.target.value)}
                                                className="w-20 h-16 border-2 border-input rounded-lg cursor-pointer"
                                            />
                                            <input
                                                type="text"
                                                value={settings.primaryColor}
                                                onChange={e => handleInputChange("primaryColor", e.target.value)}
                                                className="flex-1 px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                                placeholder="#455560"
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Used for buttons, headers, and main navigation elements
                                        </p>
                                    </div>
                                    
                                    <div className="p-4 bg-muted/30 rounded-lg">
                                        <label className="block text-sm font-semibold text-foreground mb-3">
                                            Secondary Color
                                        </label>
                                        <div className="flex items-center gap-3 mb-2">
                                            <input
                                                type="color"
                                                value={settings.secondaryColor}
                                                onChange={e => handleInputChange("secondaryColor", e.target.value)}
                                                className="w-20 h-16 border-2 border-input rounded-lg cursor-pointer"
                                            />
                                            <input
                                                type="text"
                                                value={settings.secondaryColor}
                                                onChange={e => handleInputChange("secondaryColor", e.target.value)}
                                                className="flex-1 px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                                placeholder="#5D87A1"
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Used for links, highlights, and secondary elements
                                        </p>
                                    </div>
                                    
                                    <div className="p-4 bg-muted/30 rounded-lg">
                                        <label className="block text-sm font-semibold text-foreground mb-3">
                                            Accent Color
                                        </label>
                                        <div className="flex items-center gap-3 mb-2">
                                            <input
                                                type="color"
                                                value={settings.accentColor}
                                                onChange={e => handleInputChange("accentColor", e.target.value)}
                                                className="w-20 h-16 border-2 border-input rounded-lg cursor-pointer"
                                            />
                                            <input
                                                type="text"
                                                value={settings.accentColor}
                                                onChange={e => handleInputChange("accentColor", e.target.value)}
                                                className="flex-1 px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                                placeholder="#A17D5D"
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Used for special highlights and decorative elements
                                        </p>
                                    </div>
                                </div>
                            </SectionCard>

                            <SectionCard title="Logo" icon={<ImageIcon className="w-5 h-5" />} sectionKey="images">
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                        Upload Your Church Logo
                                    </label>
                                    <div className="flex items-center gap-4 mb-3">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={e => {
                                                const file = e.target.files?.[0];
                                                if (file) handleFileUpload("logo", file);
                                            }}
                                            className="flex-1 px-4 py-3 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer file:text-sm"
                                        />
                                        {uploading === "logo" && (
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Upload className="w-4 h-4 animate-spin" />
                                                Uploading...
                                            </div>
                                        )}
                                    </div>
                                    {settings.logo && (
                                        <div className="mt-4 p-4 bg-muted/50 rounded-lg border border-input">
                                            <p className="text-xs font-medium text-muted-foreground mb-2">Current Logo:</p>
                                            <img src={settings.logo} alt="Logo preview" className="h-20 w-auto object-contain" />
                                        </div>
                                    )}
                                    <p className="mt-3 text-sm text-muted-foreground">
                                        Your logo appears at the top of every page. For best results, use a PNG or SVG file with a transparent background. Recommended height: 60-80 pixels.
                                    </p>
                                </div>
                            </SectionCard>

                            <SectionCard title="Homepage Hero Section" icon={<Eye className="w-5 h-5" />} sectionKey="hero">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-foreground mb-3">
                                            Background Images for Homepage
                                        </label>
                                        <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg mb-4">
                                            <p className="text-sm text-muted-foreground mb-2">
                                                <strong>Upload multiple images</strong> to create a beautiful rotating slideshow on your homepage. The images will automatically change every 5 seconds.
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Recommended size: 1920x600 pixels or similar wide format. JPG or PNG files work best.
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={e => {
                                                    const file = e.target.files?.[0];
                                                    if (file) handleFileUpload("heroImages", file);
                                                    e.target.value = ""; // Reset input
                                                }}
                                                className="flex-1 px-4 py-3 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer file:text-sm"
                                            />
                                            {uploading === "heroImages" && (
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Upload className="w-4 h-4 animate-spin" />
                                                    Uploading...
                                                </div>
                                            )}
                                        </div>
                                        
                                        {(settings.heroImages && settings.heroImages.length > 0) && (
                                            <div className="mt-6">
                                                <p className="text-sm font-medium text-foreground mb-3">Uploaded Images ({settings.heroImages.length}):</p>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                    {settings.heroImages.map((image, index) => (
                                                        <div key={index} className="relative group">
                                                            <div className="relative p-3 bg-muted/50 rounded-lg border border-input">
                                                                <img src={image} alt={`Hero image ${index + 1}`} className="h-32 w-full object-cover rounded-lg" />
                                                                <button
                                                                    onClick={() => {
                                                                        if (confirm("Remove this image from the slideshow?")) {
                                                                            const updatedImages = settings.heroImages.filter((_, i) => i !== index);
                                                                            handleInputChange("heroImages", updatedImages);
                                                                        }
                                                                    }}
                                                                    className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                                                                    title="Remove image"
                                                                >
                                                                    <X className="w-4 h-4" />
                                                                </button>
                                                                <div className="absolute bottom-3 left-3 bg-background/90 text-xs font-medium px-2 py-1 rounded shadow">
                                                                    Image {index + 1}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="pt-6 border-t border-input">
                                        <label className="block text-sm font-semibold text-foreground mb-3">
                                            Hero Text (Appears over the background images)
                                        </label>
                                        <MarkdownEditor
                                            value={settings.heroText || ""}
                                            onChange={value => handleInputChange("heroText", value)}
                                            label=""
                                            placeholder="Welcome to our church! We're glad you're here..."
                                            rows={8}
                                            showPreview={true}
                                        />
                                        <p className="mt-3 text-sm text-muted-foreground">
                                            This text appears prominently on your homepage over the background images. You can use basic formatting like <strong>bold</strong> and <em>italics</em>.
                                        </p>
                                    </div>
                                </div>
                            </SectionCard>
                        </div>
                    )}

                    {/* Contact Tab */}
                    {activeAdminTab === "contact" && (
                        <div className="space-y-6">
                            {/* Welcome Message */}
                            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-primary" />
                                    Contact Information & Locations
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Add your church's contact details and locations so visitors know how to reach you or where to find you.
                                </p>
                            </div>

                            <SectionCard title="Church Locations" icon={<MapPin className="w-5 h-5" />} sectionKey="locations">
                                <div className="space-y-6">
                                    <div className="p-4 bg-muted/30 rounded-lg border border-input">
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex-1">
                                                <label className="block text-sm font-semibold text-foreground mb-2">
                                                    Church Office Address
                                                </label>
                                                <p className="text-xs text-muted-foreground mb-3">
                                                    The administrative office address (where mail is sent, where the church office is located).
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2 ml-4">
                                                <input
                                                    type="checkbox"
                                                    id="showOffice"
                                                    checked={settings.showChurchOffice ?? true}
                                                    onChange={e => handleInputChange("showChurchOffice", e.target.checked)}
                                                    className="w-5 h-5 text-primary border-input rounded focus:ring-primary"
                                                />
                                                <label htmlFor="showOffice" className="text-xs font-medium text-foreground cursor-pointer whitespace-nowrap">
                                                    Show on website
                                                </label>
                                            </div>
                                        </div>
                                        <textarea
                                            value={settings.churchOffice || ""}
                                            onChange={e => handleInputChange("churchOffice", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                            rows={3}
                                            placeholder="144 Allentown Rd, Souderton, PA 18964"
                                        />
                                    </div>
                                    
                                    <div className="p-4 bg-muted/30 rounded-lg border border-input">
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex-1">
                                                <label className="block text-sm font-semibold text-foreground mb-2">
                                                    Worship Service Location
                                                </label>
                                                <p className="text-xs text-muted-foreground mb-3">
                                                    Where your church holds worship services (this might be different from the office address).
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2 ml-4">
                                                <input
                                                    type="checkbox"
                                                    id="showMeeting"
                                                    checked={settings.showMeetingLocation ?? true}
                                                    onChange={e => handleInputChange("showMeetingLocation", e.target.checked)}
                                                    className="w-5 h-5 text-primary border-input rounded focus:ring-primary"
                                                />
                                                <label htmlFor="showMeeting" className="text-xs font-medium text-foreground cursor-pointer whitespace-nowrap">
                                                    Show on website
                                                </label>
                                            </div>
                                        </div>
                                        <textarea
                                            value={settings.meetingLocation || ""}
                                            onChange={e => handleInputChange("meetingLocation", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                            rows={3}
                                            placeholder="Dock Mennonite Academy&#10;144 Allentown Rd, Souderton, PA 18964"
                                        />
                                    </div>
                                </div>
                            </SectionCard>

                            <SectionCard title="Contact Details" icon={<Phone className="w-5 h-5" />} sectionKey="contact">
                                <p className="text-sm text-muted-foreground mb-6">
                                    These contact details will appear on your Contact page and in the website footer.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-foreground mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            value={settings.phone}
                                            onChange={e => handleInputChange("phone", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                            placeholder="215-799-2212"
                                        />
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Main church phone number
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-foreground mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={settings.email}
                                            onChange={e => handleInputChange("email", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                            placeholder="hello@gracecommunity.org"
                                        />
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Main church email address
                                        </p>
                                    </div>
                                </div>
                            </SectionCard>
                        </div>
                    )}

                    {/* Social Media Tab */}
                    {activeAdminTab === "social" && (
                        <div className="space-y-6">
                            {/* Welcome Message */}
                            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                                    <LinkIcon className="w-5 h-5 text-primary" />
                                    Connect on Social Media
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Add links to your church's social media pages. These will appear as clickable icons in your website footer and on contact pages.
                                </p>
                            </div>

                            <SectionCard title="Social Media Accounts" icon={<LinkIcon className="w-5 h-5" />} sectionKey="social">
                                <p className="text-sm text-muted-foreground mb-6">
                                    Enter the full web address (URL) for each social media account. You can turn each one on or off using the "Show" checkbox.
                                </p>
                                <div className="space-y-4">
                                    <div className="p-5 border-2 border-input rounded-lg bg-card hover:border-primary/50 transition-colors">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                                                    <Facebook className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground">Facebook</label>
                                                    <p className="text-xs text-muted-foreground">Your church's Facebook page</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    id="showFacebook"
                                                    checked={settings.social.showFacebook ?? true}
                                                    onChange={e => handleInputChange("social.showFacebook", e.target.checked)}
                                                    className="w-5 h-5 text-primary border-input rounded focus:ring-primary"
                                                />
                                                <label htmlFor="showFacebook" className="text-sm font-medium text-foreground cursor-pointer">
                                                    Show on website
                                                </label>
                                            </div>
                                        </div>
                                        <input
                                            type="url"
                                            value={settings.social.facebook}
                                            onChange={e => handleInputChange("social.facebook", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                            placeholder="https://facebook.com/yourpage"
                                        />
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Example: https://facebook.com/gracecommunitychurch
                                        </p>
                                    </div>
                                    
                                    <div className="p-5 border-2 border-input rounded-lg bg-card hover:border-primary/50 transition-colors">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-pink-50 dark:bg-pink-950/30 rounded-lg">
                                                    <Instagram className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground">Instagram</label>
                                                    <p className="text-xs text-muted-foreground">Your church's Instagram profile</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    id="showInstagram"
                                                    checked={settings.social.showInstagram ?? true}
                                                    onChange={e => handleInputChange("social.showInstagram", e.target.checked)}
                                                    className="w-5 h-5 text-primary border-input rounded focus:ring-primary"
                                                />
                                                <label htmlFor="showInstagram" className="text-sm font-medium text-foreground cursor-pointer">
                                                    Show on website
                                                </label>
                                            </div>
                                        </div>
                                        <input
                                            type="url"
                                            value={settings.social.instagram}
                                            onChange={e => handleInputChange("social.instagram", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                            placeholder="https://instagram.com/yourpage"
                                        />
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Example: https://instagram.com/gracecommunitychurch
                                        </p>
                                    </div>
                                    
                                    <div className="p-5 border-2 border-input rounded-lg bg-card hover:border-primary/50 transition-colors">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-red-50 dark:bg-red-950/30 rounded-lg">
                                                    <Youtube className="w-6 h-6 text-red-600 dark:text-red-400" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-foreground">YouTube</label>
                                                    <p className="text-xs text-muted-foreground">Your church's YouTube channel</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="checkbox"
                                                    id="showYouTube"
                                                    checked={settings.social.showYouTube ?? true}
                                                    onChange={e => handleInputChange("social.showYouTube", e.target.checked)}
                                                    className="w-5 h-5 text-primary border-input rounded focus:ring-primary"
                                                />
                                                <label htmlFor="showYouTube" className="text-sm font-medium text-foreground cursor-pointer">
                                                    Show on website
                                                </label>
                                            </div>
                                        </div>
                                        <input
                                            type="url"
                                            value={settings.social.youtube}
                                            onChange={e => handleInputChange("social.youtube", e.target.value)}
                                            className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                                            placeholder="https://youtube.com/@yourchannel"
                                        />
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Example: https://youtube.com/@gracecommunitychurch or https://youtube.com/channel/yourchannelid
                                        </p>
                                    </div>
                                </div>
                            </SectionCard>
                        </div>
                    )}

                    {/* SEO Tab */}
                    {activeAdminTab === "seo" && (
                        <div className="space-y-6">
                            <SectionCard title="Site Information" icon={<Church className="w-5 h-5" />} sectionKey="siteInfo">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Site Name / Church Name
                                        </label>
                                        <input
                                            type="text"
                                            value={settings.churchName || ""}
                                            onChange={e => handleInputChange("churchName", e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Grace Community Church"
                                        />
                                        <p className="mt-1 text-xs text-muted-foreground">Official name of your church/website (used in metadata and site identity)</p>
                                    </div>
                                </div>
                            </SectionCard>
                            <SectionCard title="SEO Settings" icon={<Search className="w-5 h-5" />} sectionKey="metadata">
                            <div className="space-y-4">
                                <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                        Page Title
                                    </label>
                                    <input
                                        type="text"
                                        value={settings.metadata?.title || ""}
                                        onChange={e => handleInputChange("metadata.title", e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Grace Community Church - Making and Maturing Disciples"
                                    />
                                        <p className="mt-1 text-xs text-muted-foreground">Appears in browser tabs and search results (50-60 characters recommended)</p>
                                </div>
                                <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                        Meta Description
                                    </label>
                                    <textarea
                                        value={settings.metadata?.description || ""}
                                        onChange={e => handleInputChange("metadata.description", e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                        rows={3}
                                            placeholder="Join us at Grace Community Church for worship, fellowship, and growth in faith."
                                    />
                                        <p className="mt-1 text-xs text-muted-foreground">Appears in search results (150-160 characters recommended)</p>
                                </div>
                                <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                        Keywords
                                    </label>
                                    <input
                                        type="text"
                                        value={settings.metadata?.keywords || ""}
                                        onChange={e => handleInputChange("metadata.keywords", e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="church, christian, faith, worship, community"
                                    />
                                        <p className="mt-1 text-xs text-muted-foreground">Comma-separated keywords for search engines</p>
                                </div>
                                <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                        Author / Organization
                                    </label>
                                    <input
                                        type="text"
                                        value={settings.metadata?.author || ""}
                                        onChange={e => handleInputChange("metadata.author", e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Grace Community Church"
                                    />
                                        <p className="mt-1 text-xs text-muted-foreground">Name of the author or organization (used in meta tags)</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                            Robots (Search Engine Indexing)
                                        </label>
                                        <select
                                            value={settings.metadata?.robots || "index, follow"}
                                            onChange={e => handleInputChange("metadata.robots", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                        >
                                            <option value="index, follow">Index, Follow</option>
                                            <option value="index, nofollow">Index, No Follow</option>
                                            <option value="noindex, follow">No Index, Follow</option>
                                            <option value="noindex, nofollow">No Index, No Follow</option>
                                        </select>
                                        <p className="mt-1 text-xs text-muted-foreground">Controls how search engines index your site</p>
                                    </div>
                                    <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                            Open Graph Type
                                        </label>
                                        <select
                                            value={settings.metadata?.ogType || "website"}
                                            onChange={e => handleInputChange("metadata.ogType", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                        >
                                            <option value="website">Website</option>
                                            <option value="article">Article</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Canonical URL
                                        </label>
                                        <input
                                            type="url"
                                            value={settings.metadata?.canonicalUrl || ""}
                                            onChange={e => handleInputChange("metadata.canonicalUrl", e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="https://www.yourchurch.org"
                                        />
                                        <p className="mt-1 text-xs text-muted-foreground">Preferred URL for search engines (helps with duplicate content)</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                            Open Graph Site Name
                                        </label>
                                        <input
                                            type="text"
                                            value={settings.metadata?.ogSiteName || settings.churchName || ""}
                                            onChange={e => handleInputChange("metadata.ogSiteName", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Grace Community Church"
                                        />
                                        <p className="mt-1 text-xs text-muted-foreground">Site name for social media sharing (defaults to church name)</p>
                                    </div>
                                    <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                            Open Graph URL
                                        </label>
                                        <input
                                            type="url"
                                            value={settings.metadata?.ogUrl || settings.metadata?.canonicalUrl || ""}
                                            onChange={e => handleInputChange("metadata.ogUrl", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="https://www.yourchurch.org"
                                        />
                                        <p className="mt-1 text-xs text-muted-foreground">URL for Open Graph tags (defaults to canonical URL)</p>
                                    </div>
                                </div>
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">
                                            Open Graph Image URL
                                        </label>
                                        <input
                                            type="text"
                                            value={settings.metadata?.ogImage || ""}
                                            onChange={e => handleInputChange("metadata.ogImage", e.target.value)}
                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="/uploads/hero.jpg"
                                        />
                                        <p className="mt-1 text-xs text-muted-foreground">Image URL that appears when your site is shared on social media (1200x630px recommended)</p>
                                    </div>
                                    <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                            Twitter Card Type
                                        </label>
                                        <select
                                            value={settings.metadata?.twitterCard || "summary_large_image"}
                                            onChange={e => handleInputChange("metadata.twitterCard", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                        >
                                            <option value="summary">Summary</option>
                                            <option value="summary_large_image">Summary Large Image</option>
                                        </select>
                                        <p className="mt-1 text-xs text-muted-foreground">Type of Twitter card to display when sharing</p>
                                    </div>
                                    </div>
                            </SectionCard>
                    </div>
                )}

                    {/* Pages Tab */}
                    {activeAdminTab === "pages" && (
                        <div className="space-y-6">
                            <div className="bg-card border border-border rounded-lg shadow-sm p-6">
                                <div className="flex flex-wrap gap-2 mb-6">
                        {pageSlugs.map(({ slug, label }) => (
                            <button
                                key={slug}
                                onClick={() => setActivePageTab(slug)}
                                            className={`px-4 py-2 font-medium transition-colors rounded-lg ${
                                    activePageTab === slug
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-muted text-muted-foreground hover:bg-muted/70"
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                </div>

                                <div className="space-y-6">
                    {pageSlugs.map(({ slug, label }) => (
                        <div
                            key={slug}
                            className={activePageTab === slug ? "block" : "hidden"}
                        >
                            <div className="mb-6">
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                    Page Title
                                </label>
                                <input
                                    type="text"
                                    value={pages[slug]?.title || ""}
                                    onChange={e => handlePageTitleChange(slug, e.target.value)}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder={label}
                                />
                            </div>

                            {/* Page-Specific Settings */}
                            {slug === "home" && (
                                <div className="mb-6 p-6 bg-card border border-border rounded-lg shadow-sm">
                                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                        <Eye className="w-5 h-5 text-primary" />
                                        Home Page Hero Settings
                                    </h3>
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Hero Text
                                            </label>
                                            <MarkdownEditor
                                                value={settings.heroText || ""}
                                                onChange={value => handleInputChange("heroText", value)}
                                                label=""
                                                placeholder="Enter the text you want to display on the hero section..."
                                                rows={8}
                                                showPreview={true}
                                            />
                                            <p className="mt-2 text-xs text-muted-foreground">
                                                This text appears on the hero section of the homepage. Use Markdown for formatting.
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Hero Background Images (Multiple)
                                            </label>
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={e => {
                                                        const file = e.target.files?.[0];
                                                        if (file) handleFileUpload("heroImages", file);
                                                        e.target.value = ""; // Reset input
                                                    }}
                                                    className="flex-1 px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                />
                                                {uploading === "heroImages" && (
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Upload className="w-4 h-4 animate-spin" />
                                                        Uploading...
                                                    </div>
                                                )}
                                            </div>
                                            <p className="mt-2 text-xs text-muted-foreground">
                                                Upload multiple images to create a rotating slideshow on the home page hero section. Images will automatically rotate every 5 seconds.
                                            </p>
                                            {(settings.heroImages && settings.heroImages.length > 0) && (
                                                <div className="mt-4 space-y-3">
                                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                                        {settings.heroImages.map((image, index) => (
                                                            <div key={index} className="relative group">
                                                                <div className="relative p-3 bg-muted/50 rounded-lg">
                                                                    <img src={image} alt={`Hero image ${index + 1}`} className="h-32 w-full object-cover rounded-lg" />
                                                                    <button
                                                                        onClick={() => {
                                                                            if (confirm("Remove this image?")) {
                                                                                const updatedImages = settings.heroImages.filter((_, i) => i !== index);
                                                                                handleInputChange("heroImages", updatedImages);
                                                                            }
                                                                        }}
                                                                        className="absolute top-5 right-5 p-1.5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
                                                                        title="Remove image"
                                                                    >
                                                                        <X className="w-4 h-4" />
                                                                    </button>
                                                                    <div className="absolute bottom-5 left-5 bg-background/80 text-xs font-medium px-2 py-1 rounded">
                                                                        Image {index + 1}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    {settings.heroBg && (
                                                        <div className="mt-4 p-3 bg-muted/30 border border-primary/30 rounded-lg">
                                                            <p className="text-xs text-muted-foreground mb-2">Legacy single image (will be overridden by images above):</p>
                                                            <img src={settings.heroBg} alt="Legacy hero preview" className="h-24 w-full object-cover rounded-lg opacity-60" />
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {slug === "about" && (
                                <div className="mb-6 p-6 bg-card border border-border rounded-lg shadow-sm">
                                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                        <FileText className="w-5 h-5 text-primary" />
                                        About Page Content
                                    </h3>
                                    <textarea
                                        value={settings.about}
                                        onChange={e => handleInputChange("about", e.target.value)}
                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                        rows={8}
                                        placeholder="Brief description about your church..."
                                    />
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        This content appears on the About page. Use the blocks below for additional content.
                                    </p>
                                </div>
                            )}

                            {slug === "visit" && (
                                <div className="mb-6 space-y-6">
                                    <div className="p-6 bg-card border border-border rounded-lg shadow-sm">
                                        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                            <ImageIcon className="w-5 h-5 text-primary" />
                                            Visit Page Settings
                                        </h3>
                                        <div className="space-y-6">
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    Upload Visit Page Hero Photo
                                                </label>
                                                <div className="flex items-center gap-4">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={e => {
                                                            const file = e.target.files?.[0];
                                                            if (file) handleFileUpload("visit.photo", file);
                                                        }}
                                                        className="flex-1 px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                    />
                                                    {uploading === "visit.photo" && (
                                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                            <Upload className="w-4 h-4 animate-spin" />
                                                            Uploading...
                                                        </div>
                                                    )}
                                                </div>
                                                {(settings.visit?.photo || "") && (
                                                    <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                                                        <img src={settings.visit?.photo || ""} alt="Visit page photo preview" className="h-48 w-full object-cover rounded-lg" />
                                                    </div>
                                                )}
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    This photo appears at the top of the "Plan Your Visit" page as a hero image. Recommended size: 1920x600px or similar wide aspect ratio.
                                                </p>
                                            </div>
                                            
                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    Intro Text
                                                </label>
                                                <textarea
                                                    value={settings.visit?.whatToExpect?.intro || ""}
                                                    onChange={e => handleInputChange("visit.whatToExpect.intro", e.target.value)}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    rows={3}
                                                    placeholder="Thanks for your interest in our church! We want to welcome you..."
                                                />
                                                <p className="mt-1 text-xs text-muted-foreground">Intro text that appears below the page title</p>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    Sunday Worship Title
                                                </label>
                                                <input
                                                    type="text"
                                                    value={settings.visit?.whatToExpect?.sundayWorship?.title || ""}
                                                    onChange={e => handleInputChange("visit.whatToExpect.sundayWorship.title", e.target.value)}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    placeholder="SUNDAY WORSHIP SERVICE"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    Sunday Worship Description
                                                </label>
                                                <textarea
                                                    value={settings.visit?.whatToExpect?.sundayWorship?.description || ""}
                                                    onChange={e => handleInputChange("visit.whatToExpect.sundayWorship.description", e.target.value)}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    rows={4}
                                                    placeholder="Our Sunday Worship Service plays a vital role..."
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    What to Expect Title
                                                </label>
                                                <input
                                                    type="text"
                                                    value={settings.visit?.whatToExpect?.atGathering?.title || ""}
                                                    onChange={e => handleInputChange("visit.whatToExpect.atGathering.title", e.target.value)}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    placeholder="WHAT TO EXPECT AT OUR GATHERING"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    What to Expect Intro
                                                </label>
                                                <textarea
                                                    value={settings.visit?.whatToExpect?.atGathering?.intro || ""}
                                                    onChange={e => handleInputChange("visit.whatToExpect.atGathering.intro", e.target.value)}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    rows={2}
                                                    placeholder="At Grace Community Church you can expect to be warmly welcomed..."
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    What to Expect Points (one per line)
                                                </label>
                                                <textarea
                                                    value={(settings.visit?.whatToExpect?.atGathering?.points || []).join('\n')}
                                                    onChange={e => {
                                                        const points = e.target.value.split('\n').filter(p => p.trim());
                                                        handleInputChange("visit.whatToExpect.atGathering.points", points);
                                                    }}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    rows={6}
                                                    placeholder="While we take worship and the word of God seriously..."
                                                />
                                                <p className="mt-1 text-xs text-muted-foreground">Enter each point on a new line</p>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        What to Wear Text
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={settings.visit?.quickInfo?.whatToWear || ""}
                                                        onChange={e => handleInputChange("visit.quickInfo.whatToWear", e.target.value)}
                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="Come as you are"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Kids Welcome Text
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={settings.visit?.quickInfo?.kidsWelcome || ""}
                                                        onChange={e => handleInputChange("visit.quickInfo.kidsWelcome", e.target.value)}
                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="Children's Ministry Available"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-foreground mb-2">
                                                    Contact Section Message
                                                </label>
                                                <textarea
                                                    value={settings.visit?.contactMessage || ""}
                                                    onChange={e => handleInputChange("visit.contactMessage", e.target.value)}
                                                    className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                    rows={2}
                                                    placeholder="We'd love to answer any questions you have..."
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {slug === "how-to-connect" && (
                                <div className="mb-6 p-6 bg-card border border-border rounded-lg shadow-sm">
                                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                        <ImageIcon className="w-5 h-5 text-primary" />
                                        How to Connect Page Photos
                                    </h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Connect Page Hero Image
                                            </label>
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={e => {
                                                        const file = e.target.files?.[0];
                                                        if (file) handleFileUpload("connect.heroImage", file);
                                                    }}
                                                    className="flex-1 px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                />
                                                {uploading === "connect.heroImage" && (
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Upload className="w-4 h-4 animate-spin" />
                                                        Uploading...
                                                    </div>
                                                )}
                                            </div>
                                            {settings.connect?.heroImage && (
                                                <div className="mt-3 relative group">
                                                    <div className="relative p-3 bg-muted/50 rounded-lg">
                                                        <img src={settings.connect.heroImage} alt="Connect hero preview" className="h-48 w-full object-cover rounded-lg" />
                                                        <button
                                                            onClick={() => {
                                                                if (confirm("Remove this image?")) {
                                                                    handleInputChange("connect.heroImage", "");
                                                                }
                                                            }}
                                                            className="absolute top-5 right-5 p-1.5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
                                                            title="Remove image"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Hero background image for the "How to Connect" page. Recommended size: 1920x500px or similar wide aspect ratio.
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Community Photo
                                            </label>
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={e => {
                                                        const file = e.target.files?.[0];
                                                        if (file) handleFileUpload("connect.communityImage", file);
                                                    }}
                                                    className="flex-1 px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                />
                                                {uploading === "connect.communityImage" && (
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Upload className="w-4 h-4 animate-spin" />
                                                        Uploading...
                                                    </div>
                                                )}
                                            </div>
                                            {settings.connect?.communityImage && (
                                                <div className="mt-3 relative group">
                                                    <div className="relative p-3 bg-muted/50 rounded-lg">
                                                        <img src={settings.connect.communityImage} alt="Community photo preview" className="h-48 w-full object-cover rounded-lg" />
                                                        <button
                                                            onClick={() => {
                                                                if (confirm("Remove this image?")) {
                                                                    handleInputChange("connect.communityImage", "");
                                                                }
                                                            }}
                                                            className="absolute top-5 right-5 p-1.5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
                                                            title="Remove image"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Community photo that appears next to the intro text. Recommended size: 1200x900px or similar 4:3 aspect ratio.
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Additional Images (3)
                                            </label>
                                            <p className="text-xs text-muted-foreground mb-3">
                                                These images appear in a grid below the ministry cards on the "How to Connect" page.
                                            </p>
                                            <div className="space-y-4">
                                                {[1, 2, 3].map((num) => {
                                                    const imageKey = `image${num}` as 'image1' | 'image2' | 'image3';
                                                    const imageUrl = settings.connect?.images?.[imageKey];
                                                    return (
                                                        <div key={num}>
                                                            <label className="block text-xs font-medium text-foreground mb-2">
                                                                Image {num}
                                                            </label>
                                                            <div className="flex items-center gap-4">
                                                                <input
                                                                    type="file"
                                                                    accept="image/*"
                                                                    onChange={e => {
                                                                        const file = e.target.files?.[0];
                                                                        if (file) handleFileUpload(`connect.images.${imageKey}`, file);
                                                                        e.target.value = "";
                                                                    }}
                                                                    className="flex-1 px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                                />
                                                                {uploading === `connect.images.${imageKey}` && (
                                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                                        <Upload className="w-4 h-4 animate-spin" />
                                                                        Uploading...
                                                                    </div>
                                                                )}
                                                            </div>
                                                            {imageUrl && (
                                                                <div className="mt-3 relative group">
                                                                    <div className="relative p-3 bg-muted/50 rounded-lg">
                                                                        <img src={imageUrl} alt={`Connect image ${num}`} className="h-32 w-full object-cover rounded-lg" />
                                                                        <button
                                                                            onClick={() => {
                                                                                if (confirm("Remove this image?")) {
                                                                                    handleInputChange(`connect.images.${imageKey}`, "");
                                                                                }
                                                                            }}
                                                                            className="absolute top-5 right-5 p-1.5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
                                                                            title="Remove image"
                                                                        >
                                                                            <X className="w-4 h-4" />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {slug === "sermons" && (
                                <div className="mb-6 p-6 bg-card border border-border rounded-lg shadow-sm">
                                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                        <FileText className="w-5 h-5 text-primary" />
                                        Sermon Links & Hero Image
                                    </h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Sermons Hero Image
                                            </label>
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={e => {
                                                        const file = e.target.files?.[0];
                                                        if (file) handleFileUpload("sermons.heroImage", file);
                                                    }}
                                                    className="flex-1 px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                />
                                                {uploading === "sermons.heroImage" && (
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Upload className="w-4 h-4 animate-spin" />
                                                        Uploading...
                                                    </div>
                                                )}
                                            </div>
                                            {settings.sermons?.heroImage && (
                                                <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                                                    <img src={settings.sermons.heroImage} alt="Sermons hero preview" className="h-48 w-full object-cover rounded-lg" />
                                                </div>
                                            )}
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Hero background image for the Sermons page (e.g., pastor preaching). Recommended size: 1920x600px or similar wide aspect ratio.
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Full Sermon Library URL
                                            </label>
                                            <input
                                                type="url"
                                                value={settings.sermons?.fullLibraryUrl || ""}
                                                onChange={e => handleInputChange("sermons.fullLibraryUrl", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                                placeholder="https://gcchurchpa.churchcenter.com/channels/5927"
                                            />
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Link to your full sermon library (e.g., Church Center, YouTube playlist, etc.)
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Spotify Podcast URL
                                            </label>
                                            <input
                                                type="url"
                                                value={settings.sermons?.spotifyUrl || ""}
                                                onChange={e => handleInputChange("sermons.spotifyUrl", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                                placeholder="https://open.spotify.com/show/..."
                                            />
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Link to your Spotify podcast page
                                            </p>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">
                                                Apple Podcasts URL
                                            </label>
                                            <input
                                                type="url"
                                                value={settings.sermons?.applePodcastsUrl || ""}
                                                onChange={e => handleInputChange("sermons.applePodcastsUrl", e.target.value)}
                                                className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                                placeholder="https://podcasts.apple.com/..."
                                            />
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                Link to your Apple Podcasts page
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Add Block Menu */}
                                            <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                                                <label className="block text-sm font-medium text-foreground mb-3">
                                    Add Content Block
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => handleBlockAdd(slug, "text")}
                                                        className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                    >
                                                        <Plus className="w-4 h-4" />
                                                        Text
                                    </button>
                                    {slug !== "visit" && (
                                        <button
                                            onClick={() => handleBlockAdd(slug, "image")}
                                            className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                        >
                                            <Plus className="w-4 h-4" />
                                            Image
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleBlockAdd(slug, "list")}
                                                        className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                    >
                                                        <Plus className="w-4 h-4" />
                                                        List
                                    </button>
                                    {slug === "leadership" && (
                                        <button
                                            onClick={() => handleBlockAdd(slug, "leader-profile")}
                                                            className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                        >
                                                            <Plus className="w-4 h-4" />
                                                            Leader
                                        </button>
                                    )}
                                    {slug === "visit" && (
                                        <>
                                            <button
                                                onClick={() => handleBlockAdd(slug, "service-time")}
                                                className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Service Time
                                            </button>
                                            <button
                                                onClick={() => handleBlockAdd(slug, "map")}
                                                className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Map
                                            </button>
                                        </>
                                    )}
                                    {slug === "how-to-connect" && (
                                        <>
                                            <button
                                                onClick={() => handleBlockAdd(slug, "image")}
                                                className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Image
                                            </button>
                                            <button
                                                onClick={() => handleBlockAdd(slug, "service-time")}
                                                className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Service Time
                                            </button>
                                            <button
                                                onClick={() => handleBlockAdd(slug, "map")}
                                                className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Map
                                            </button>
                                        </>
                                    )}
                                                    {slug === "how-to-connect" && (
                                        <button
                                                            onClick={() => handleBlockAdd(slug, "contact-info")}
                                                            className="px-4 py-2 text-sm bg-background border border-input rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
                                        >
                                                            <Plus className="w-4 h-4" />
                                                            Contact
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Blocks */}
                            <div className="space-y-4">
                                {(pages[slug]?.blocks || []).map((block, index) => (
                                    <div
                                        key={block.id}
                                                        className="p-5 border-2 border-border rounded-lg bg-card"
                                    >
                                                        <div className="flex items-center justify-between mb-4">
                                                            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                                {block.type.replace("-", " ")}
                                            </span>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleBlockMove(slug, block.id, "up")}
                                                    disabled={index === 0}
                                                                    className="p-2 text-xs bg-muted rounded-lg hover:bg-muted/70 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                                    title="Move up"
                                                >
                                                                    <ChevronUp className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleBlockMove(slug, block.id, "down")}
                                                    disabled={index === (pages[slug]?.blocks || []).length - 1}
                                                                    className="p-2 text-xs bg-muted rounded-lg hover:bg-muted/70 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                                    title="Move down"
                                                >
                                                                    <ChevronDown className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleBlockRemove(slug, block.id)}
                                                                    className="p-2 text-xs bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors"
                                                                    title="Delete"
                                                >
                                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                                        {/* Render block editors based on type */}
                                        {block.type === "text" && (
                                                <MarkdownEditor
                                                    value={block.content || ""}
                                                    onChange={value => handleBlockChange(slug, block.id, { content: value })}
                                                    label="Content"
                                                                placeholder="Enter your content using Markdown..."
                                                    rows={6}
                                                    showPreview={true}
                                                />
                                        )}

                                        {block.type === "image" && (
                                                            <div className="space-y-4">
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Upload Image
                                                    </label>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={async (e) => {
                                                            const file = e.target.files?.[0];
                                                            if (file) {
                                                                setUploading(`image-${block.id}`);
                                                                const formData = new FormData();
                                                                formData.append("file", file);
                                                                formData.append("fieldName", `page-image-${block.id}`);
                                                                try {
                                                                    const res = await fetch("/api/upload", {
                                                                        method: "POST",
                                                                        body: formData,
                                                                    });
                                                                    const data = await res.json();
                                                                    if (data.url) {
                                                                        handleBlockChange(slug, block.id, { url: data.url });
                                                                    }
                                                                } catch (err) {
                                                                    console.error("Upload failed:", err);
                                                                } finally {
                                                                    setUploading(null);
                                                                }
                                                            }
                                                        }}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                    />
                                                    {uploading === `image-${block.id}` && (
                                                                        <p className="mt-2 text-sm text-muted-foreground flex items-center gap-2">
                                                                            <Upload className="w-4 h-4 animate-spin" />
                                                                            Uploading...
                                                                        </p>
                                                    )}
                                                </div>
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Or enter Image URL
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.url || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { url: e.target.value })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="/uploads/image.jpg"
                                                    />
                                                    {block.url && (
                                                                        <img src={block.url} alt="Preview" className="mt-3 h-32 w-auto object-contain rounded-lg border border-input" />
                                                    )}
                                                </div>
                                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                                        <label className="block text-sm font-medium text-foreground mb-2">
                                                        Alt Text
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.alt || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { alt: e.target.value })}
                                                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="Description of image"
                                                    />
                                                </div>
                                                <div>
                                                                        <label className="block text-sm font-medium text-foreground mb-2">
                                                        Caption (optional)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.caption || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { caption: e.target.value })}
                                                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="Image caption"
                                                    />
                                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {block.type === "list" && (
                                                            <div className="space-y-4">
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        List Title (optional)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.title || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { title: e.target.value })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="List title"
                                                    />
                                                </div>
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Items (one per line)
                                                    </label>
                                                    <textarea
                                                        value={(block.items || []).join("\n")}
                                                        onChange={e => handleBlockChange(slug, block.id, { items: e.target.value.split("\n").filter(i => i.trim()) })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        rows={5}
                                                        placeholder="Item 1&#10;Item 2&#10;Item 3"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {block.type === "leader-profile" && (
                                                            <div className="space-y-4">
                                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div>
                                                                        <label className="block text-sm font-medium text-foreground mb-2">
                                                            Name
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={block.name || ""}
                                                            onChange={e => handleBlockChange(slug, block.id, { name: e.target.value })}
                                                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                            placeholder="Pastor John Smith"
                                                        />
                                                    </div>
                                                    <div>
                                                                        <label className="block text-sm font-medium text-foreground mb-2">
                                                            Role
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={block.role || ""}
                                                            onChange={e => handleBlockChange(slug, block.id, { role: e.target.value })}
                                                                            className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                            placeholder="Senior Pastor"
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Upload Photo
                                                    </label>
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={async (e) => {
                                                            const file = e.target.files?.[0];
                                                            if (file) {
                                                                setUploading(`leader-photo-${block.id}`);
                                                                const formData = new FormData();
                                                                formData.append("file", file);
                                                                formData.append("fieldName", `leader-photo-${block.id}`);
                                                                try {
                                                                    const res = await fetch("/api/upload", {
                                                                        method: "POST",
                                                                        body: formData,
                                                                    });
                                                                    const data = await res.json();
                                                                    if (data.url) {
                                                                        handleBlockChange(slug, block.id, { photo: data.url });
                                                                    }
                                                                } catch (err) {
                                                                    console.error("Upload failed:", err);
                                                                } finally {
                                                                    setUploading(null);
                                                                }
                                                            }
                                                        }}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:bg-primary file:text-primary-foreground file:cursor-pointer"
                                                    />
                                                    {uploading === `leader-photo-${block.id}` && (
                                                                        <p className="mt-2 text-sm text-muted-foreground flex items-center gap-2">
                                                                            <Upload className="w-4 h-4 animate-spin" />
                                                                            Uploading...
                                                                        </p>
                                                    )}
                                                </div>
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Or enter Photo URL
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.photo || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { photo: e.target.value })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="/uploads/photo.jpg"
                                                    />
                                                    {block.photo && (
                                                                        <img src={block.photo} alt="Preview" className="mt-3 h-32 w-auto object-contain rounded-lg border border-input" />
                                                    )}
                                                </div>
                                                <div>
                                                    <MarkdownEditor
                                                        value={block.bio || ""}
                                                        onChange={value => handleBlockChange(slug, block.id, { bio: value })}
                                                        label="Bio"
                                                                        placeholder="Enter bio using Markdown..."
                                                        rows={4}
                                                        showPreview={true}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {block.type === "service-time" && (
                                                            <div className="space-y-4">
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Title (optional)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.title || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { title: e.target.value })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="Service Times"
                                                    />
                                                </div>
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Times (one per line)
                                                    </label>
                                                    <textarea
                                                        value={(block.times || []).join("\n")}
                                                        onChange={e => handleBlockChange(slug, block.id, { times: e.target.value.split("\n").filter(t => t.trim()) })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        rows={3}
                                                        placeholder="Sundays at 10:00 AM&#10;Wednesdays at 7:00 PM"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {block.type === "contact-info" && (
                                                            <div className="p-4 bg-muted/50 rounded-lg">
                                                                <p className="text-sm text-muted-foreground">
                                                                    Contact info will automatically pull from site settings (phone, email, addresses).
                                                                </p>
                                                                <div className="mt-3">
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Title (optional)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.title || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { title: e.target.value })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="Get in Touch"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {block.type === "map" && (
                                                            <div className="space-y-4">
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Title (optional)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={block.title || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { title: e.target.value })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        placeholder="Find Us"
                                                    />
                                                </div>
                                                <div>
                                                                    <label className="block text-sm font-medium text-foreground mb-2">
                                                        Address (optional)
                                                    </label>
                                                    <textarea
                                                        value={block.address || ""}
                                                        onChange={e => handleBlockChange(slug, block.id, { address: e.target.value })}
                                                                        className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                                                        rows={2}
                                                        placeholder="Leave blank to use meeting location from site settings"
                                                    />
                                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                                        If left blank, the map will use the meeting location from site settings.
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                                {(pages[slug]?.blocks || []).length === 0 && (
                                                    <div className="p-8 text-center border-2 border-dashed border-input rounded-lg">
                                                        <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                                                        <p className="text-muted-foreground">No content blocks yet. Click the buttons above to add blocks.</p>
                                                    </div>
                                                )}
                            </div>
                        </div>
                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
