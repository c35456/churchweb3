"use client";

import React, { useState, useEffect } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";

type MarkdownEditorProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    rows?: number;
    label?: string;
    showPreview?: boolean;
};

export default function MarkdownEditor({
    value,
    onChange,
    placeholder = "Enter your content here...",
    rows = 8,
    label,
    showPreview = true,
}: MarkdownEditorProps) {
    const [isMarkdown, setIsMarkdown] = useState(true);
    const [showHelp, setShowHelp] = useState(false);
    const [htmlPreview, setHtmlPreview] = useState("");
    const [markdownText, setMarkdownText] = useState("");

    // Initialize markdown text from HTML value
    useEffect(() => {
        if (value && value.trim().startsWith("<")) {
            // It's HTML - for display purposes, we'll show it as HTML
            // User can edit in HTML mode or start fresh in markdown
            setMarkdownText("");
        } else if (value) {
            // Assume it's markdown or plain text
            setMarkdownText(value);
        } else {
            setMarkdownText("");
        }
    }, []); // Only on mount

    useEffect(() => {
        if (isMarkdown && markdownText) {
            try {
                const html = marked.parse(markdownText);
                const sanitized = DOMPurify.sanitize(html);
                setHtmlPreview(sanitized);
            } catch (error) {
                setHtmlPreview("<p>Error parsing markdown</p>");
            }
        } else {
            setHtmlPreview(value || "");
        }
    }, [markdownText, isMarkdown, value]);

    // Get display value based on mode
    const getDisplayValue = () => {
        if (isMarkdown) {
            return markdownText;
        }
        return value || "";
    };

    return (
        <div className="space-y-3">
            {label && (
                <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {label}
                    </label>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setShowHelp(!showHelp)}
                            className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300"
                        >
                            {showHelp ? "Hide" : "Show"} Formatting Help
                        </button>
                        <label className="flex items-center gap-2 text-xs">
                            <input
                                type="checkbox"
                                checked={isMarkdown}
                                onChange={e => setIsMarkdown(e.target.checked)}
                                className="w-4 h-4"
                            />
                            <span className="text-neutral-600 dark:text-neutral-400">Markdown</span>
                        </label>
                    </div>
                </div>
            )}

            {showHelp && (
                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-xs text-neutral-700 dark:text-neutral-300">
                    <p className="font-semibold mb-2">Markdown Formatting:</p>
                                    <ul className="space-y-1 list-disc list-inside">
                                        <li><code>**bold**</code> or <code>__bold__</code> → <strong>bold</strong></li>
                                        <li><code>*italic*</code> or <code>_italic_</code> → <em>italic</em></li>
                                        <li><code># Heading 1</code></li>
                                        <li><code>## Heading 2</code></li>
                                        <li><code>### Heading 3</code></li>
                                        <li><code>- List item</code> or <code>* List item</code></li>
                                        <li><code>1. Numbered list</code></li>
                                        <li><code>[Link text](https://url.com)</code></li>
                                        <li>Empty line for new paragraph</li>
                                    </ul>
                                </div>
                            )}

                            <div className={showPreview ? "grid grid-cols-1 md:grid-cols-2 gap-4" : ""}>
                                <div>
                                    <textarea
                                        value={getDisplayValue()}
                                        onChange={e => {
                                            if (isMarkdown) {
                                                // In markdown mode, update markdown text and convert to HTML
                                                const markdown = e.target.value;
                                                setMarkdownText(markdown);
                                                try {
                                                    if (markdown.trim()) {
                                                        const html = marked.parse(markdown);
                                                        const sanitized = DOMPurify.sanitize(html);
                                                        onChange(sanitized);
                                                    } else {
                                                        onChange("");
                                                    }
                                                } catch (error) {
                                                    // If parsing fails, still update markdown text
                                                    setMarkdownText(markdown);
                                                }
                                            } else {
                                                // HTML mode - pass HTML directly
                                                onChange(e.target.value);
                                            }
                                        }}
                                        className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-100 font-mono text-sm"
                                        rows={rows}
                                        placeholder={isMarkdown ? placeholder : "<p>HTML content...</p>"}
                                    />
                                    {!isMarkdown && (
                                        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                                            HTML mode - enter raw HTML code
                                        </p>
                                    )}
                                    {isMarkdown && value && value.trim().startsWith("<") && (
                                        <p className="mt-1 text-xs text-yellow-600 dark:text-yellow-400">
                                            Note: This content is currently HTML. Switch to HTML mode to edit, or start fresh with Markdown.
                                        </p>
                                    )}
                                </div>

                                {showPreview && (
                                    <div>
                                        <p className="text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                            Preview:
                                        </p>
                                        <div className="p-3 border border-neutral-300 dark:border-neutral-600 rounded-md bg-white dark:bg-neutral-800 min-h-[120px] prose prose-sm dark:prose-invert max-w-none">
                                            {htmlPreview ? (
                                                <div dangerouslySetInnerHTML={{ __html: htmlPreview }} />
                                            ) : (
                                                <p className="text-neutral-400 italic">Preview will appear here...</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                }

