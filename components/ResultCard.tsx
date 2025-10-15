import React from 'react';
import { GenerationResult } from '../types';

interface ResultCardProps {
    result: GenerationResult;
    onRegenerate: () => void;
    onGenerateVariations: () => void;
    isGeneratingVariations: boolean;
    onView: (imageUrl: string) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onRegenerate, onGenerateVariations, isGeneratingVariations, onView }) => {
    
    const handleDownload = () => {
        const a = document.createElement('a');
        a.href = result.imageUrl;
        a.download = `kanvasgo_${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const aspectRatioMatch = result.prompt.match(/Rasio(?: )?(\d+:\d+)/);
    const aspectRatio = aspectRatioMatch ? aspectRatioMatch[1] : '3:4';
    
    const aspectRatios: { [key: string]: string } = {
        '1:1': 'aspect-square',
        '3:4': 'aspect-[3/4]',
        '4:5': 'aspect-[4/5]',
        '9:16': 'aspect-[9/16]',
        '16:9': 'aspect-[16/9]',
        '4:3': 'aspect-[4/3]',
    };
    const aspectRatioClass = aspectRatios[aspectRatio] || 'aspect-[3/4]';

    return (
        <div className="w-full max-w-md">
            <div className="result-card-frame">
                <div className={`${aspectRatioClass} w-full bg-gray-100 result-card-image-wrapper`}>
                     <img src={result.imageUrl} alt="Generated result" className="w-full h-full object-cover" />
                </div>
            </div>
            <div className="p-2 flex items-center justify-center gap-2 mt-2">
                <button onClick={onRegenerate} title="Generate Ulang" className="action-btn p-2.5"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 2v6h-6"/><path d="M2.5 22v-6h6"/><path d="M2 11.5a10 10 0 0 1 18.8-4.3l-4.3 4.3a4 4 0 0 0-5.2 6.7l-4.3 4.3A10 10 0 0 1 2 11.5z"/></svg></button>
                <button onClick={handleDownload} title="Unduh" className="action-btn p-2.5"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg></button>
                <button onClick={() => onView(result.imageUrl)} title="Lihat" className="action-btn p-2.5"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
                <button onClick={onGenerateVariations} disabled={isGeneratingVariations} title="Buat Variasi" className="action-btn p-2.5 disabled:opacity-50 disabled:cursor-not-allowed w-9 h-9 flex items-center justify-center">
                    {isGeneratingVariations ? 
                        <div className="loader !w-4 !h-4 !border-2 !border-t-gray-800"></div> : 
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3L9.5 8.5L4 11L9.5 13.5L12 19L14.5 13.5L20 11L14.5 8.5L12 3z"/><path d="M5 3v4h4"/><path d="M15 17v4h4"/></svg>
                    }
                </button>
            </div>
        </div>
    );
};