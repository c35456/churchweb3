"use client";

import React from "react";
import Image from "next/image";
import { useTina, TinaField } from "tinacms/dist/react";

type EditableImageProps = {
    field: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
    priority?: boolean;
    tina?: {
        query: string;
        variables: Record<string, unknown>;
        data: Record<string, unknown>;
    };
};

export default function EditableImage(props: EditableImageProps) {
    const { field, alt, width, height, className = "", priority = false, tina } = props;
    const tinaResult = tina ? useTina(tina) : null;
    const fieldPath = field.startsWith("site.") ? field : `site.${field}`;

    // Get image src from Tina data
    const getImageSrc = () => {
        if (tinaResult?.data) {
            const keys = fieldPath.split(".");
            let value: any = tinaResult.data;
            for (const key of keys) {
                value = value?.[key];
            }
            return value?.src || value?.url || null;
        }
        return null;
    };

    const imageSrc = getImageSrc();

    return (
        <TinaField name={fieldPath} component="image">
            {imageSrc ? (
                <Image
                    src={imageSrc}
                    alt={alt}
                    width={width}
                    height={height}
                    className={className}
                    priority={priority}
                />
            ) : (
                <div
                    className={`flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5 ${className}`}
                    style={{ width, height }}
                >
                    <span className="text-xs font-semibold text-primary/60">Image</span>
                </div>
            )}
        </TinaField>
    );
}

