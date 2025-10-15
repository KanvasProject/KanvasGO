
import React, { useState, useEffect, useCallback } from 'react';
import { WelcomeModal } from './components/WelcomeModal';
import { ControlsPanel } from './components/ControlsPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { buildAdvancedPrompt } from './services/promptBuilder';
import { callGenerationAPI } from './services/geminiService';
import { AppState, GenerationResult, GenerationParams, ConceptId } from './types';
import { RANDOM_POSES } from './constants';

const App: React.FC = () => {
    const [isWelcomeModalOpen, setWelcomeModalOpen] = useState(false);
    const [lastGenParams, setLastGenParams] = useState<GenerationParams | null>(null);
    const [appState, setAppState] = useState<AppState>({
        isLoading: false,
        isGeneratingVariations: false,
        isDescribing: false,
        results: [],
        variations: [],
        progress: { text: '' },
        currentView: 'initial',
    });

    useEffect(() => {
        if (!localStorage.getItem('welcomeShown')) {
            setWelcomeModalOpen(true);
            localStorage.setItem('welcomeShown', 'true');
        }
    }, []);

    const handleGenerate = useCallback(async (params: GenerationParams, newPose?: string) => {
        if (appState.isLoading) return;

        const finalParams = { ...params };
        if (newPose) {
            finalParams.manualPosePrompt = newPose;
        }
        
        setLastGenParams(finalParams);
        setAppState(prev => ({ ...prev, isLoading: true, currentView: 'loading', results: [], variations: [], progress: { text: 'Menganalisis referensi...' } }));

        const { selectedConcepts, numberOfImages } = finalParams;
        
        const generationPromises = [];

        setAppState(prev => ({ ...prev, progress: { text: 'Membangun prompt AI...' } }));

        if (selectedConcepts.length === 1 && !newPose) {
            // If one concept is selected and not changing pose, respect numberOfImages
            for (let i = 0; i < numberOfImages; i++) {
                let currentPose = '';
                if (i === 0 && finalParams.manualPosePrompt) {
                    currentPose = finalParams.manualPosePrompt;
                } else if (numberOfImages > 1) {
                    currentPose = RANDOM_POSES[Math.floor(Math.random() * RANDOM_POSES.length)];
                }
                
                const singleGenerationParams = { ...finalParams, manualPosePrompt: currentPose, selectedConcept: selectedConcepts[0] as ConceptId };
                const prompt = buildAdvancedPrompt(singleGenerationParams);
                generationPromises.push(callGenerationAPI(prompt, singleGenerationParams));
            }
        } else {
            // If multiple concepts are selected OR changing pose, generate one image per concept
            for (const conceptId of selectedConcepts) {
                const singleGenerationParams = { ...finalParams, selectedConcept: conceptId };
                const prompt = buildAdvancedPrompt(singleGenerationParams);
                generationPromises.push(callGenerationAPI(prompt, singleGenerationParams));
            }
        }
        
        const totalImages = generationPromises.length;
        setAppState(prev => ({ ...prev, progress: { text: `Menghubungi model AI (${totalImages} gambar)...` } }));
        
        const results = await Promise.all(generationPromises);
        const successfulResults = results.filter(Boolean) as GenerationResult[];
        
        if (successfulResults.length > 0) {
            setAppState(prev => ({ ...prev, results: successfulResults }));
        } else {
             alert("Gagal membuat gambar. Silakan coba lagi.");
        }

        setAppState(prev => ({ ...prev, isLoading: false, currentView: successfulResults.length > 0 ? 'result' : 'initial' }));
    }, [appState.isLoading]);

    const handleRegenerate = useCallback(async () => {
        if (!lastGenParams) {
            alert("Konteks generasi tidak ditemukan. Harap generate gambar baru terlebih dahulu.");
            return;
        }
        await handleGenerate(lastGenParams);
    }, [lastGenParams, handleGenerate]);

    const handleChangePose = useCallback(async (newPose: string) => {
        if (!lastGenParams) {
            alert("Konteks generasi tidak ditemukan. Harap generate gambar baru terlebih dahulu.");
            return;
        }
        if (!newPose.trim()) {
            alert("Silakan masukkan deskripsi pose yang baru.");
            return;
        }
        await handleGenerate(lastGenParams, newPose);
    }, [lastGenParams, handleGenerate]);

    const handleGenerateVariations = useCallback(async () => {
        if (appState.isLoading || appState.isGeneratingVariations || !lastGenParams) return;

        setAppState(prev => ({ ...prev, isGeneratingVariations: true, progress: { text: 'Membuat variasi...' } }));

        const VARIATION_POSES = [
            'Pose candid, tertawa alami melihat ke samping',
            'Pose duduk santai di kursi, menatap kamera dengan senyum lembut',
            'Pose melamun, melihat ke luar jendela dengan ekspresi tenang',
            'Pose lucu, memberikan ekspresi wajah yang ceria dan konyol'
        ];
        
        // Generate variations based on the first concept of the last generation
        const baseConcept = lastGenParams.selectedConcepts[0];

        const generationPromises = VARIATION_POSES.map(pose => {
            const variationParams = { ...lastGenParams, manualPosePrompt: pose, selectedConcept: baseConcept };
            const prompt = buildAdvancedPrompt(variationParams);
            return callGenerationAPI(prompt, variationParams);
        });

        const results = await Promise.all(generationPromises);
        const successfulResults = results.filter(Boolean) as GenerationResult[];

        setAppState(prev => ({
            ...prev,
            isGeneratingVariations: false,
            variations: successfulResults,
        }));

    }, [appState.isLoading, appState.isGeneratingVariations, lastGenParams]);

    return (
        <>
            {isWelcomeModalOpen && <WelcomeModal onClose={() => setWelcomeModalOpen(false)} />}

            <div className="w-full max-w-screen-2xl mx-auto flex flex-col items-center">
                 <header className="w-full text-center py-6 mb-8">
                    <div className="flex justify-center items-center gap-3">
                        <svg width="36" height="36" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="64" height="64" rx="12" fill="#111827"/>
                            <path d="M22 18V46" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M42 18L30 32L42 46" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">KanvasGo</h1>
                    </div>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-10 gap-8 w-full">
                    <ControlsPanel 
                        onGenerate={handleGenerate} 
                        isGenerating={appState.isLoading}
                        isDescribing={appState.isDescribing}
                        setAppState={setAppState}
                    />
                    <ResultsPanel
                        state={appState}
                        onRegenerate={handleRegenerate}
                        onChangePose={handleChangePose}
                        onGenerateVariations={handleGenerateVariations}
                    />
                </main>

                <footer className="w-full text-center py-8 mt-8 text-sm text-gray-500">
                    <p>© 2024 KanvasGo. Dibuat dengan ❤️ oleh Rohmat Hadi Wijaya.</p>
                </footer>
            </div>
        </>
    );
};

export default App;