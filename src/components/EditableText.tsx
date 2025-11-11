"use client";

import React from "react";
import { useTina, TinaField } from "tinacms/dist/react";

type EditableTextProps = {
    field: string;
    className?: string;
    tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
    tina?: {
        query: string;
        variables: Record<string, unknown>;
        data: Record<string, unknown>;
    };
    children?: React.ReactNode;
};

export default function EditableText(props: EditableTextProps) {
    const { field, className = "", tag = "p", tina, children } = props;
    const tinaResult = tina ? useTina(tina) : null;
    const fieldPath = field.startsWith("site.") ? field : `site.${field}`;

    const Tag = tag;
    const isTextarea = field.includes("about") || field.includes("tagline") || field.includes("address");

    // Get value from Tina data if available
    const getValue = () => {
        if (tinaResult?.data) {
            const keys = fieldPath.split(".");
            let value: any = tinaResult.data;
            for (const key of keys) {
                value = value?.[key];
            }
            return value || children || "";
        }
        return children || "";
    };

    const value = getValue();

    // Always wrap in TinaField for inline editing capability
    return (
        <TinaField name={fieldPath} component={isTextarea ? "textarea" : "text"}>
            <Tag className={className}>{value}</Tag>
        </TinaField>
    );
}

