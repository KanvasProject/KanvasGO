
import React from 'react';

interface ButtonOption {
    value: string;
    label: React.ReactNode;
}

interface ButtonSelectorProps {
    options: ButtonOption[];
    selectedValue: string;
    onSelect: (value: any) => void;
    gridCols: string;
    buttonClassName?: string;
}

export const ButtonSelector: React.FC<ButtonSelectorProps> = ({
    options,
    selectedValue,
    onSelect,
    gridCols,
    buttonClassName = '',
}) => {
    return (
        <div className={`grid gap-2 ${gridCols}`}>
            {options.map(option => (
                <button
                    key={option.value}
                    onClick={() => onSelect(option.value)}
                    className={`btn-secondary control-btn rounded-lg ${buttonClassName} ${selectedValue === option.value ? 'active' : ''}`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}