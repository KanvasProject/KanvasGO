
import React from 'react';
import { Style } from '../types';

interface StyleSelectorProps {
    styles: Style[];
    selectedStyle: string;
    onSelect: (styleId: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ styles, selectedStyle, onSelect }) => {
    return (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {styles.map(style => (
                <button
                    key={style.id}
                    onClick={() => onSelect(style.id)}
                    className={`style-button group ${selectedStyle === style.id ? 'active' : ''}`}
                    title={style.name}
                >
                    <img 
                        src={style.previewUrl} 
                        alt={style.name} 
                        className="style-preview w-full h-20 object-cover" 
                    />
                    <div className="style-name">
                        {style.name}
                    </div>
                </button>
            ))}
        </div>
    );
};