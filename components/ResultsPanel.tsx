import React, { useState, useEffect } from 'react';
import { AppState, GenerationResult } from '../types';
import { ResultCard } from './ResultCard';

interface ResultsPanelProps {
    state: AppState;
    onRegenerate: () => void;
    onChangePose: (newPose: string) => void;
    onGenerateVariations: () => void;
}

const InitialState: React.FC = () => (
    <div className="text-center text-gray-400 flex flex-col justify-center items-center h-full w-full bg-white rounded-2xl border border-gray-200">
        <svg className="mx-auto h-12 w-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l-1.586-1.586a2 2 0 00-2.828 0L6 14"/></svg>
        <h3 className="text-lg font-medium text-gray-600">Hasil Anda akan muncul di sini</h3>
    </div>
);

const LoadingState: React.FC<{ progress: AppState['progress'] }> = ({ progress }) => {
    return (
        <div className="text-center text-gray-600 w-full flex flex-col justify-center items-center h-full bg-white rounded-2xl border border-gray-200">
            <div className="loader"></div>
            <div className="mt-4 text-base font-medium">{progress.text || 'Memulai proses...'}</div>
            <p className="text-sm text-gray-500">AI sedang bekerja, mohon tunggu.</p>
        </div>
    );
};

const ResultView: React.FC<{
    state: AppState;
    onRegenerate: () => void;
    onChangePose: (newPose: string) => void;
    onGenerateVariations: () => void;
    onViewImage: (url: string) => void;
}> = ({ state, onRegenerate, onChangePose, onGenerateVariations, onViewImage }) => {
    const [posePrompt, setPosePrompt] = useState('');
    const { results, isLoading, isGeneratingVariations, variations } = state;
    const [primaryResultIndex, setPrimaryResultIndex] = useState(0);

    useEffect(() => {
        setPrimaryResultIndex(0);
    }, [results]);

    if (!results || results.length === 0) return null;

    const primaryResult = results[primaryResultIndex];

    const handlePoseChangeClick = () => {
        onChangePose(posePrompt);
    }

    const handleDownloadVariation = (e: React.MouseEvent, url: string, index: number) => {
        e.stopPropagation(); 
        const a = document.createElement('a');
        a.href = url;
        a.download = `kanvasgo_variation_${index + 1}_${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="w-full h-full flex flex-col items-center">
             <ResultCard 
                result={primaryResult} 
                onRegenerate={onRegenerate}
                onGenerateVariations={onGenerateVariations}
                isGeneratingVariations={isGeneratingVariations}
                onView={() => onViewImage(primaryResult.imageUrl)}
            />
            {results.length > 1 && (
                <div className="mt-4 w-full max-w-md">
                    <div className="grid grid-cols-4 gap-2">
                        {results.map((res, index) => (
                            <button 
                                key={index} 
                                onClick={() => setPrimaryResultIndex(index)}
                                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 ${primaryResultIndex === index ? 'border-gray-900 shadow-md scale-105' : 'border-transparent hover:border-gray-400'}`}
                                title={`Lihat Gambar ${index + 1}`}
                            >
                                <img src={res.imageUrl} alt={`Result ${index + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            )}
            
            <div className="mt-6 w-full max-w-md">
                <label htmlFor="change-pose-prompt" className="block text-sm font-semibold text-gray-700 mb-2">Ubah Pose</label>
                <textarea id="change-pose-prompt" rows={2} value={posePrompt} onChange={e => setPosePrompt(e.target.value)} className="w-full p-2 text-sm" placeholder="Contoh: tersenyum sambil melambaikan tangan..."></textarea>
                <button onClick={handlePoseChangeClick} disabled={isLoading} className="w-full mt-2 btn-primary font-semibold py-2 px-4 text-sm disabled:opacity-50">
                    {isLoading ? 'Memproses...' : 'Generate Pose Baru'}
                </button>
            </div>
            
            {(isGeneratingVariations || variations.length > 0) && (
                <div className="mt-8 w-full max-w-md">
                    <div className="flex items-center gap-3 mb-4">
                        <h3 className="text-base font-semibold text-gray-800">Variasi Pose</h3>
                        {isGeneratingVariations && <div className="loader !w-4 !h-4 !border-2 !border-t-gray-800"></div>}
                    </div>
                    {variations.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {variations.map((variation, index) => (
                                <div key={index} className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200 hover:shadow-md transition-shadow cursor-pointer" onClick={() => onViewImage(variation.imageUrl)}>
                                    <img src={variation.imageUrl} alt={`Variation ${index + 1}`} className="w-full h-full object-cover" />
                                    <button 
                                        onClick={(e) => handleDownloadVariation(e, variation.imageUrl, index)}
                                        className="absolute top-1.5 right-1.5 bg-black bg-opacity-40 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-opacity-60"
                                        title="Unduh Variasi"
                                        aria-label="Unduh Variasi"
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}


export const ResultsPanel: React.FC<ResultsPanelProps> = ({ state, onRegenerate, onChangePose, onGenerateVariations }) => {
    const [modalImageUrl, setModalImageUrl] = useState<string | null>(null);

    const renderContent = () => {
        switch (state.currentView) {
            case 'initial':
                return <InitialState />;
            case 'loading':
                return <LoadingState progress={state.progress} />;
            case 'result':
                return <ResultView state={state} onRegenerate={onRegenerate} onChangePose={onChangePose} onGenerateVariations={onGenerateVariations} onViewImage={setModalImageUrl} />;
            default:
                return <InitialState />;
        }
    };
    
    return (
        <div className="lg:col-span-6 flex flex-col justify-center items-center min-h-[60vh] lg:min-h-0">
            {renderContent()}
            {modalImageUrl && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal" onClick={() => setModalImageUrl(null)}>
                    <img src={modalImageUrl} className="max-w-[90vw] max-h-[90vh] rounded-lg shadow-2xl modal-content border-0" onClick={e => e.stopPropagation()} alt="Generated concept view"/>
                </div>
            )}
        </div>
    );
};