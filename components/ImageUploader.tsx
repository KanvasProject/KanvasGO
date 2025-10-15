

import React, { useState, useRef } from 'react';

interface ImageUploaderProps {
    id: string;
    onChange: (file: File | null, base64: string | null) => void;
    placeholderText: string;
    isWide?: boolean;
}

const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
});

export const ImageUploader: React.FC<ImageUploaderProps> = ({ id, onChange, placeholderText, isWide = false }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const objectUrl = URL.createObjectURL(file);
            setPreview(objectUrl);
            const base64 = await toBase64(file);
            onChange(file, base64);
        } else {
            setPreview(null);
            onChange(null, null);
        }
    };

    const PlaceholderIcon = () => (
        <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
    );

    const WidePlaceholderIcon = () => (
         <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1.586-1.586a2 2 0 00-2.828 0L6 14"/></svg>
    );

    return (
        <label htmlFor={id} className="cursor-pointer">
            <div className={`image-placeholder w-full ${isWide ? 'aspect-video' : 'aspect-square'} rounded-lg flex flex-col items-center justify-center p-2`}>
                {preview ? (
                    <img src={preview} className={`w-full h-full ${isWide ? 'object-contain': 'object-cover'} rounded-lg`} alt="Preview" />
                ) : (
                    <div>
                        {isWide ? <WidePlaceholderIcon /> : <PlaceholderIcon />}
                        <p className="mt-1 text-xs text-center text-gray-500">{placeholderText}</p>
                    </div>
                )}
            </div>
            <input
                type="file"
                id={id}
                ref={fileInputRef}
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
            />
        </label>
    );
};