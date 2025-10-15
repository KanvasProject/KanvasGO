import React, { useState, useCallback } from 'react';
import { GenerationParams, PersonInfo, AppState, WeddingAttire, WeddingLocation, ConceptId, CameraEffect } from '../types';
import { CONCEPTS, CONCEPT_ICONS, DEFAULT_NEGATIVE_PROMPT, COSPLAY_CHARACTERS, STYLES } from '../constants';
import { ImageUploader } from './ImageUploader';
import { ButtonSelector } from './ButtonSelector';
import { StyleSelector } from './StyleSelector';
import { describeImage, describeClothing } from '../services/geminiService';

interface AccordionSectionProps {
    title: string;
    badge?: string;
    isOpen: boolean;
    onToggle: () => void;
    children: React.ReactNode;
}

const AccordionSection: React.FC<AccordionSectionProps> = ({ title, badge, isOpen, onToggle, children }) => (
    <div className="border-b border-gray-200">
        <button onClick={onToggle} className="w-full flex justify-between items-center py-4 text-left">
            <div className="flex items-center gap-3">
                 <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
                 {badge && <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{badge}</span>}
            </div>
            <svg className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </button>
        <div className={`accordion-content ${isOpen ? 'visible' : ''}`}>
            <div className="pb-6">
                {children}
            </div>
        </div>
    </div>
);

const ConceptSettingsInput: React.FC<{label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder?: string}> = ({label, value, onChange, placeholder}) => (
    <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
        <input type="text" value={value} onChange={onChange} className="w-full p-2 text-sm" placeholder={placeholder} />
    </div>
);

const ConceptSettingsTextarea: React.FC<{label: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, placeholder?: string, rows?: number}> = ({label, value, onChange, placeholder, rows = 2}) => (
    <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
        <textarea value={value} onChange={onChange} rows={rows} className="w-full p-2 text-sm" placeholder={placeholder}></textarea>
    </div>
);


export const ControlsPanel: React.FC<{
    onGenerate: (params: GenerationParams) => void;
    isGenerating: boolean;
    isDescribing: boolean;
    setAppState: React.Dispatch<React.SetStateAction<AppState>>;
}> = ({ onGenerate, isGenerating, isDescribing, setAppState }) => {
    const [openSection, setOpenSection] = useState('referensi');
    const [isDescribingClothing, setIsDescribingClothing] = useState(false);

    const [params, setParams] = useState<GenerationParams>({
        personInfo: [{ id: `person-${Date.now()}`, age: '25', height: '175 cm' }],
        selectedConcepts: ['studio'],
        cameraAngle: 'medium',
        cameraComposition: 'eyelevel',
        lightingStyle: 'auto',
        aspectRatio: '3:4',
        faceFidelity: 'max',
        manualPosePrompt: '',
        bodyFidelity: 'similar',
        studioBgColor: 'Soft Gray',
        studioDecor: '',
        photoboxRoomColor: 'Pastel Pink',
        photoboxCameraMode: 'normal',
        photoboxAccessories: '',
        kIdolColorTone: 'Rose Quartz and Serenity Blue',
        kIdolProps: 'Microphone stand, chic stool',
        mirrorSelfieLocation: 'Chic bedroom with aesthetic decor',
        paraglidingLocation: 'Mountainous coast with a blue ocean below',
        glassGardenPlantType: 'Lush tropical plants like monstera and ferns',
        desertRideTimeOfDay: 'Golden hour',
        savannaTimeOfDay: 'Golden hour',
        cloudPicnicProps: 'A fluffy blanket and a wicker picnic basket',
        lakeRelaxActivity: 'Reading a book',
        oasisFlora: 'Lush palm trees and tropical flowers',
        lunarLightColor: 'Warm golden light',
        azureCloudType: 'Fluffy cumulus clouds',
        scholarlyLocation: 'A grand library with tall bookshelves',
        blossomFlowerType: 'Pink cherry blossoms (sakura)',
        minimalistBgColor: 'Neutral gray',
        minimalistShadows: 'hard',
        enchantedGardenTheme: 'Fairy tale with glowing mushrooms and fireflies',
        mafiaEra: '1920s Prohibition era',
        mafiaLocation: 'A dimly lit, smoky speakeasy bar',
        underwaterFauna: 'Penyu Raksasa',
        underwaterSetting: 'Taman Koral Bercahaya',
        underwaterColor: 'Biru Karibia Jernih',
        retroFuturismEra: 'Synthwave 1980-an',
        retroFuturismElements: 'Mobil Terbang Klasik, Papan Iklan Hologram',
        retroFuturismLocation: 'Jalanan Kota Sibuk',
        enchantedTeaPartyTime: 'Senja Magis',
        enchantedTeaPartyDetails: 'Kue yang Bercahaya, Minuman Berkilau',
        enchantedTeaPartyGuests: 'Peri Kecil',
        holographicColor: 'Biru Elektrik',
        holographicWeather: 'Hujan Deras',
        jendelaSenjaLocation: 'Kamar Tidur Nyaman',
        jendelaSenjaElements: 'Cermin Antik & Bunga',
        jendelaSenjaLight: 'Sinar Terang & Dramatis',
        neonRideCarType: 'Mobil Sport Modern',
        neonRideLocation: 'SPBU Malam Hari',
        neonRideColor: 'Ungu Elektrik',
        urbanPerspectiveBuildingStyle: 'Gedung Pencakar Langit Modern',
        urbanPerspectiveTimeOfDay: 'Malam Berbintang',
        urbanPerspectiveCameraLens: 'Lensa Ultra-Wide',
        lofiStudyLocation: 'Ruang Kelas Kosong',
        lofiStudyActivity: 'Mendengarkan Musik',
        lofiStudyWeather: 'Cahaya Sore Hari',
        manualMode: 'prompt',
        manualPrompt: '',
        clothingPrompt: '',
        negativePrompt: DEFAULT_NEGATIVE_PROMPT,
        birthdayBg: 'Ruang tamu meriah',
        birthdayLocation: 'Dalam ruangan',
        birthdayDecor: 'Balon, pita, dan kue ulang tahun',
        birthdayPalette: 'Warna-warni cerah',
        cosplayerCharacter: 'luffy_onepiece',
        graduationLocation: 'Studio Latar Polos',
        graduationTogaColor: 'Toga hitam dengan selempang satin',
        graduationAccessories: 'Memegang gulungan ijazah dengan pita merah',
        graduationSchoolName: '',
        winterLocation: 'Hutan pinus bersalju',
        winterWeather: 'Salju turun dengan lembut',
        winterProps: 'Mantel musim dingin yang tebal, syal, dan topi kupluk',
        weddingAttire: 'jas_gaun',
        weddingLocation: 'studio',
        weddingJawaColor: 'Putih gading dengan aksen emas',
        weddingSundaColor: 'Putih cerah dengan siger perak',
        weddingBanjarColor: 'Kuning keemasan dengan hiasan payet merah',
        weddingMinangColor: 'Merah marun dengan suntiang emas',
        weddingModernColor: 'Jas hitam klasik dan gaun putih elegan',
        weddingLocationDetail: 'Studio foto profesional dengan latar belakang polos dan properti minimalis',
        cameraEffects: [],
        selectedStyle: 'none',
        numberOfImages: 1,
        files: { face: [null], manualConcept: null },
        base64: { face: [null], manualConcept: null },
    });

    const updateParam = <K extends keyof GenerationParams>(key: K, value: GenerationParams[K]) => {
        setParams(prev => ({ ...prev, [key]: value }));
    };

    const handleConceptSelect = (conceptId: ConceptId) => {
        setParams(prev => {
            const currentSelection = prev.selectedConcepts;
            if (currentSelection.includes(conceptId)) {
                return { ...prev, selectedConcepts: currentSelection.filter(id => id !== conceptId) };
            } else if (currentSelection.length < 4) {
                return { ...prev, selectedConcepts: [...currentSelection, conceptId] };
            }
            return prev;
        });
    };

    const handleFaceFileChange = (file: File | null, base64: string | null, index: number) => {
        setParams(prev => {
            const newFaceFiles = [...prev.files.face];
            const newBase64Faces = [...prev.base64.face];
            newFaceFiles[index] = file;
            newBase64Faces[index] = base64;
            return {
                ...prev,
                files: { ...prev.files, face: newFaceFiles },
                base64: { ...prev.base64, face: newBase64Faces },
            };
        });
    };
    
    const handleClothingFileChange = async (file: File | null, base64: string | null) => {
        if (base64) {
            setIsDescribingClothing(true);
            const description = await describeClothing(base64);
            setIsDescribingClothing(false);
            if (description) {
                updateParam('clothingPrompt', description);
            } else {
                alert("Gagal mendeskripsikan pakaian. Silakan coba lagi atau tulis manual.");
            }
        }
    };

    const handleManualConceptFileChange = async (file: File | null, base64: string | null) => {
        updateParam('manualMode', 'image');
        setParams(prev => ({
            ...prev,
            files: { ...prev.files, manualConcept: file },
            base64: { ...prev.base64, manualConcept: base64 },
        }));
        if (base64) {
            setAppState(prev => ({ ...prev, isDescribing: true }));
            const description = await describeImage(base64);
            setAppState(prev => ({ ...prev, isDescribing: false }));
            if (description) {
                updateParam('manualPrompt', description);
            } else {
                alert("Gagal mendeskripsikan gambar konsep. Silakan coba lagi atau tulis manual.");
            }
        }
    };

    const updatePersonInfo = (index: number, key: keyof Omit<PersonInfo, 'id'>, value: string) => {
        setParams(prev => {
            const newPersonInfo = [...prev.personInfo];
            newPersonInfo[index] = { ...newPersonInfo[index], [key]: value };
            return { ...prev, personInfo: newPersonInfo };
        });
    };

    const addPerson = () => {
        if (params.personInfo.length >= 4) {
            alert("Maksimal 4 orang yang dapat ditambahkan."); return;
        }
        setParams(prev => ({
            ...prev,
            personInfo: [...prev.personInfo, { id: `person-${Date.now()}`, age: '', height: '' }],
            files: { ...prev.files, face: [...prev.files.face, null] },
            base64: { ...prev.base64, face: [...prev.base64.face, null] },
        }));
    };
    
    const removePerson = (index: number) => {
        if (params.personInfo.length <= 1) return;
        setParams(prev => ({
            ...prev,
            personInfo: prev.personInfo.filter((_, i) => i !== index),
            files: { ...prev.files, face: prev.files.face.filter((_, i) => i !== index) },
            base64: { ...prev.base64, face: prev.base64.face.filter((_, i) => i !== index) },
        }));
    };

    const handleGenerateClick = useCallback(() => {
         if (!params.files.face[0]) { alert('Harap unggah foto referensi untuk Orang 1.'); return; }
         if (!params.selectedConcepts.length) { alert('Harap pilih setidaknya satu konsep.'); return; }
         if (params.selectedConcepts.includes('manual') && params.manualMode === 'image' && !params.files.manualConcept) { alert('Harap unggah gambar referensi untuk konsep manual.'); return; }
        onGenerate(params);
    }, [onGenerate, params]);
    
    const toggleSection = (section: string) => setOpenSection(prev => prev === section ? '' : section);

    const handleEffectSelect = (effect: CameraEffect) => {
        setParams(prev => {
            const currentEffects = prev.cameraEffects;
            if (currentEffects.includes(effect)) {
                return { ...prev, cameraEffects: currentEffects.filter(e => e !== effect) };
            } else {
                return { ...prev, cameraEffects: [...currentEffects, effect] };
            }
        });
    };

    const fidelityLabels = { face: { 'normal': "Normal", 'high': "Tinggi", 'max': "Maksimal" }, body: { 'auto': "Otomatis", 'similar': "Mirip", 'very_similar': "Sangat Mirip" } };

    const renderContextualSettings = (conceptId: ConceptId) => {
        const settingsMap: { [key in ConceptId]?: React.ReactNode } = {
            manual: (
                <div>
                    <ButtonSelector options={[{value: 'prompt', label: 'Tulis'}, {value: 'image', label: 'Gambar'}]} selectedValue={params.manualMode} onSelect={value => updateParam('manualMode', value)} gridCols='grid grid-cols-2' />
                    <div className='mt-3'>
                        {params.manualMode === 'image' && (
                            <div className="relative mb-2">
                                <ImageUploader id="manual-concept-upload" onChange={handleManualConceptFileChange} placeholderText="Unggah Konsep" isWide={true} />
                                {isDescribing && (<div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg"><div className="loader !w-5 !h-5 !border-2"></div></div>)}
                            </div>
                        )}
                        <textarea value={params.manualPrompt} onChange={e => updateParam('manualPrompt', e.target.value)} rows={4} className="w-full p-2 text-sm" placeholder="Jelaskan konsep yang Anda inginkan..."></textarea>
                    </div>
                </div>
            ),
            studio: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Warna Latar" value={params.studioBgColor} onChange={e => updateParam('studioBgColor', e.target.value)} placeholder="Contoh: Putih, Abu-abu..." />
                    <ConceptSettingsTextarea label="Dekorasi (Opsional)" value={params.studioDecor} onChange={e => updateParam('studioDecor', e.target.value)} placeholder="Contoh: pot tanaman..." />
                </div>
            ),
            cosplayer: (
                <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Karakter Anime</label>
                    <select
                        value={params.cosplayerCharacter}
                        onChange={e => updateParam('cosplayerCharacter', e.target.value)}
                        className="w-full p-2 text-sm bg-white border border-gray-300 rounded-md"
                    >
                        {COSPLAY_CHARACTERS.map(char => (
                            <option key={char.id} value={char.id}>{char.name}</option>
                        ))}
                    </select>
                </div>
            ),
            graduation: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Lokasi" value={params.graduationLocation} onChange={e => updateParam('graduationLocation', e.target.value)} placeholder="Contoh: Di depan gedung rektorat" />
                    <ConceptSettingsInput label="Warna Toga & Selempang" value={params.graduationTogaColor} onChange={e => updateParam('graduationTogaColor', e.target.value)} placeholder="Contoh: Toga hitam, selempang biru" />
                    <ConceptSettingsTextarea label="Aksesori / Aksi" value={params.graduationAccessories} onChange={e => updateParam('graduationAccessories', e.target.value)} placeholder="Contoh: Melempar topi toga ke udara" />
                    <ConceptSettingsInput label="Nama Sekolah (Opsional)" value={params.graduationSchoolName} onChange={e => updateParam('graduationSchoolName', e.target.value)} placeholder="Untuk detail halus pada selempang" />
                </div>
            ),
            wedding: (
                <div className="space-y-3">
                     <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Jenis Busana</label>
                        <ButtonSelector options={[{value: 'jas_gaun', label: 'Modern'}, {value: 'jawa', label: 'Jawa'}, {value: 'sunda', label: 'Sunda'}, {value: 'banjar', label: 'Banjar'}, {value: 'minang', label: 'Minang'}]} selectedValue={params.weddingAttire} onSelect={value => updateParam('weddingAttire', value as WeddingAttire)} buttonClassName="text-xs py-1" gridCols="grid-cols-3" />
                     </div>
                     
                     {params.weddingAttire === 'jas_gaun' && <ConceptSettingsInput label="Warna Busana Modern" value={params.weddingModernColor} onChange={e => updateParam('weddingModernColor', e.target.value)} placeholder="Contoh: Jas hitam, gaun putih"/>}
                     {params.weddingAttire === 'jawa' && <ConceptSettingsInput label="Warna Busana Jawa" value={params.weddingJawaColor} onChange={e => updateParam('weddingJawaColor', e.target.value)} placeholder="Contoh: Putih gading, emas"/>}
                     {params.weddingAttire === 'sunda' && <ConceptSettingsInput label="Warna Busana Sunda" value={params.weddingSundaColor} onChange={e => updateParam('weddingSundaColor', e.target.value)} placeholder="Contoh: Putih cerah, perak"/>}
                     {params.weddingAttire === 'banjar' && <ConceptSettingsInput label="Warna Busana Banjar" value={params.weddingBanjarColor} onChange={e => updateParam('weddingBanjarColor', e.target.value)} placeholder="Contoh: Kuning keemasan, merah"/>}
                     {params.weddingAttire === 'minang' && <ConceptSettingsInput label="Warna Busana Minang" value={params.weddingMinangColor} onChange={e => updateParam('weddingMinangColor', e.target.value)} placeholder="Contoh: Merah marun, emas"/>}

                     <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Lokasi</label>
                        <ButtonSelector options={[{value: 'pelaminan_indoor', label: 'Indoor'}, {value: 'pelaminan_outdoor', label: 'Outdoor'}, {value: 'studio', label: 'Studio'}]} selectedValue={params.weddingLocation} onSelect={value => updateParam('weddingLocation', value as WeddingLocation)} buttonClassName="text-xs py-1" gridCols="grid-cols-3" />
                     </div>
                     <ConceptSettingsTextarea label="Detail Lokasi (Opsional)" value={params.weddingLocationDetail} onChange={e => updateParam('weddingLocationDetail', e.target.value)} placeholder="Contoh: Didekorasi dengan mawar putih..." />
                </div>
            ),
             k_idol: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Tone Warna" value={params.kIdolColorTone} onChange={e => updateParam('kIdolColorTone', e.target.value)} />
                    <ConceptSettingsTextarea label="Properti" value={params.kIdolProps} onChange={e => updateParam('kIdolProps', e.target.value)} />
                </div>
            ),
            mirror_selfie: <ConceptSettingsInput label="Lokasi" value={params.mirrorSelfieLocation} onChange={e => updateParam('mirrorSelfieLocation', e.target.value)} />,
            paragliding: <ConceptSettingsInput label="Pemandangan" value={params.paraglidingLocation} onChange={e => updateParam('paraglidingLocation', e.target.value)} />,
            glass_garden: <ConceptSettingsInput label="Jenis Tumbuhan" value={params.glassGardenPlantType} onChange={e => updateParam('glassGardenPlantType', e.target.value)} />,
            desert_ride: <ConceptSettingsInput label="Waktu" value={params.desertRideTimeOfDay} onChange={e => updateParam('desertRideTimeOfDay', e.target.value)} />,
            savanna: <ConceptSettingsInput label="Waktu" value={params.savannaTimeOfDay} onChange={e => updateParam('savannaTimeOfDay', e.target.value)} />,
            cloud_picnic: <ConceptSettingsInput label="Properti" value={params.cloudPicnicProps} onChange={e => updateParam('cloudPicnicProps', e.target.value)} />,
            lake_relax: <ConceptSettingsInput label="Aktivitas" value={params.lakeRelaxActivity} onChange={e => updateParam('lakeRelaxActivity', e.target.value)} />,
            oasis: <ConceptSettingsInput label="Flora" value={params.oasisFlora} onChange={e => updateParam('oasisFlora', e.target.value)} />,
            lunar: <ConceptSettingsInput label="Warna Cahaya" value={params.lunarLightColor} onChange={e => updateParam('lunarLightColor', e.target.value)} />,
            azure: <ConceptSettingsInput label="Jenis Awan" value={params.azureCloudType} onChange={e => updateParam('azureCloudType', e.target.value)} />,
            scholarly: <ConceptSettingsInput label="Lokasi" value={params.scholarlyLocation} onChange={e => updateParam('scholarlyLocation', e.target.value)} />,
            blossom: <ConceptSettingsInput label="Jenis Bunga" value={params.blossomFlowerType} onChange={e => updateParam('blossomFlowerType', e.target.value)} />,
            minimalist: (
                 <div className="space-y-3">
                    <ConceptSettingsInput label="Warna Latar" value={params.minimalistBgColor} onChange={e => updateParam('minimalistBgColor', e.target.value)} />
                    <div><label className="block text-xs font-medium text-gray-600 mb-1">Bayangan</label><ButtonSelector options={[{value: 'soft', label: 'Lembut'},{value: 'hard', label: 'Keras'},{value: 'dramatic', label: 'Dramatis'}]} selectedValue={params.minimalistShadows} onSelect={value => updateParam('minimalistShadows', value)} buttonClassName="text-sm py-1" gridCols="grid-cols-3" /></div>
                </div>
            ),
            enchanted: <ConceptSettingsInput label="Tema Taman" value={params.enchantedGardenTheme} onChange={e => updateParam('enchantedGardenTheme', e.target.value)} />,
            underwater: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Fauna Laut" value={params.underwaterFauna} onChange={e => updateParam('underwaterFauna', e.target.value)} placeholder="Contoh: Penyu, Lumba-lumba..."/>
                    <ConceptSettingsInput label="Suasana" value={params.underwaterSetting} onChange={e => updateParam('underwaterSetting', e.target.value)} placeholder="Contoh: Reruntuhan Kuno..."/>
                    <ConceptSettingsInput label="Warna Air" value={params.underwaterColor} onChange={e => updateParam('underwaterColor', e.target.value)} placeholder="Contoh: Biru Tua Misterius..."/>
                </div>
            ),
            retro_futurism: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Pilih Era" value={params.retroFuturismEra} onChange={e => updateParam('retroFuturismEra', e.target.value)} placeholder="Contoh: Atom Punk 1950-an..."/>
                    <ConceptSettingsInput label="Elemen Futuristik" value={params.retroFuturismElements} onChange={e => updateParam('retroFuturismElements', e.target.value)} placeholder="Contoh: Mobil Terbang Klasik..."/>
                    <ConceptSettingsInput label="Lokasi" value={params.retroFuturismLocation} onChange={e => updateParam('retroFuturismLocation', e.target.value)} placeholder="Contoh: Kafe Luar Angkasa..."/>
                </div>
            ),
            enchanted_tea_party: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Waktu" value={params.enchantedTeaPartyTime} onChange={e => updateParam('enchantedTeaPartyTime', e.target.value)} placeholder="Contoh: Senja Magis..."/>
                    <ConceptSettingsInput label="Detail Pesta" value={params.enchantedTeaPartyDetails} onChange={e => updateParam('enchantedTeaPartyDetails', e.target.value)} placeholder="Contoh: Kue yang Bercahaya..."/>
                    <ConceptSettingsInput label="Tamu Fantasi (Opsional)" value={params.enchantedTeaPartyGuests} onChange={e => updateParam('enchantedTeaPartyGuests', e.target.value)} placeholder="Contoh: Peri Kecil..."/>
                </div>
            ),
            holographic_memory: (
                <div className="space-y-3">
                    <p className="text-xs text-gray-500 bg-gray-100 p-2 rounded-md">Figur hologram akan dibuat menyerupai referensi 'Orang 1'.</p>
                    <ConceptSettingsInput label="Warna Cahaya" value={params.holographicColor} onChange={e => updateParam('holographicColor', e.target.value)} placeholder="Contoh: Biru Elektrik..."/>
                    <ConceptSettingsInput label="Cuaca" value={params.holographicWeather} onChange={e => updateParam('holographicWeather', e.target.value)} placeholder="Contoh: Hujan Deras..."/>
                </div>
            ),
            jendela_senja: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Lokasi Ruangan" value={params.jendelaSenjaLocation} onChange={e => updateParam('jendelaSenjaLocation', e.target.value)} placeholder="Contoh: Kamar Tidur Nyaman..."/>
                    <ConceptSettingsInput label="Elemen Interior" value={params.jendelaSenjaElements} onChange={e => updateParam('jendelaSenjaElements', e.target.value)} placeholder="Contoh: Cermin Antik & Bunga..."/>
                    <ConceptSettingsInput label="Intensitas Cahaya" value={params.jendelaSenjaLight} onChange={e => updateParam('jendelaSenjaLight', e.target.value)} placeholder="Contoh: Sinar Terang & Dramatis..."/>
                </div>
            ),
            neon_ride: (
                 <div className="space-y-3">
                    <ConceptSettingsInput label="Jenis Kendaraan" value={params.neonRideCarType} onChange={e => updateParam('neonRideCarType', e.target.value)} placeholder="Contoh: Mobil Sport Modern..."/>
                    <ConceptSettingsInput label="Lokasi" value={params.neonRideLocation} onChange={e => updateParam('neonRideLocation', e.target.value)} placeholder="Contoh: SPBU Malam Hari..."/>
                    <ConceptSettingsInput label="Warna Neon" value={params.neonRideColor} onChange={e => updateParam('neonRideColor', e.target.value)} placeholder="Contoh: Ungu Elektrik..."/>
                </div>
            ),
            urban_perspective: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Gaya Arsitektur" value={params.urbanPerspectiveBuildingStyle} onChange={e => updateParam('urbanPerspectiveBuildingStyle', e.target.value)} placeholder="Contoh: Pencakar Langit Modern..."/>
                    <ConceptSettingsInput label="Waktu" value={params.urbanPerspectiveTimeOfDay} onChange={e => updateParam('urbanPerspectiveTimeOfDay', e.target.value)} placeholder="Contoh: Siang Hari Cerah..."/>
                    <ConceptSettingsInput label="Jenis Lensa" value={params.urbanPerspectiveCameraLens} onChange={e => updateParam('urbanPerspectiveCameraLens', e.target.value)} placeholder="Contoh: Lensa Ultra-Wide..."/>
                </div>
            ),
            lofi_study: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Lokasi" value={params.lofiStudyLocation} onChange={e => updateParam('lofiStudyLocation', e.target.value)} placeholder="Contoh: Ruang Kelas Kosong..."/>
                    <ConceptSettingsInput label="Aktivitas" value={params.lofiStudyActivity} onChange={e => updateParam('lofiStudyActivity', e.target.value)} placeholder="Contoh: Mendengarkan Musik..."/>
                    <ConceptSettingsInput label="Cuaca / Cahaya" value={params.lofiStudyWeather} onChange={e => updateParam('lofiStudyWeather', e.target.value)} placeholder="Contoh: Cahaya Sore Hari..."/>
                </div>
            ),
            mafia: (
                <div className="space-y-3">
                    <ConceptSettingsInput label="Era" value={params.mafiaEra} onChange={e => updateParam('mafiaEra', e.target.value)} />
                    <ConceptSettingsInput label="Lokasi" value={params.mafiaLocation} onChange={e => updateParam('mafiaLocation', e.target.value)} />
                </div>
            ),
        };
        const setting = settingsMap[conceptId];
        if (setting) {
             const conceptName = CONCEPTS.find(c => c.id === conceptId)?.name;
             return (
                 <div className="p-4 bg-gray-50 rounded-lg border" key={conceptId}>
                    <h3 className="text-sm font-semibold mb-3 text-gray-700">Pengaturan: {conceptName}</h3>
                    {setting}
                </div>
             )
        }
        return null;
    }

    const conceptsBadge = params.selectedConcepts.map(id => CONCEPTS.find(c => c.id === id)?.name).join(', ');
    const isManualImageMode = params.selectedConcepts.includes('manual') && params.manualMode === 'image';

    return (
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 self-start">
            <AccordionSection title="1. Referensi Utama" isOpen={openSection === 'referensi'} onToggle={() => toggleSection('referensi')}>
                 <div className="space-y-4">
                    {params.personInfo.map((person, index) => (
                        <div key={person.id} className="p-4 rounded-xl border border-gray-200 bg-gray-50/50">
                             <div className="flex justify-between items-center mb-3">
                                <h3 className="font-semibold text-gray-800">Orang {index + 1}</h3>
                                {params.personInfo.length > 1 && (
                                    <button onClick={() => removePerson(index)} className="text-xl font-bold text-red-400 hover:text-red-600 leading-none" title={`Hapus Orang ${index + 1}`}>&times;</button>
                                )}
                            </div>
                            <div className="grid grid-cols-3 gap-4 items-start">
                                <div className="col-span-1">
                                    <ImageUploader 
                                        id={`face-upload-${index}`} 
                                        onChange={(file, base64) => handleFaceFileChange(file, base64, index)} 
                                        placeholderText="Wajah" 
                                    />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <div>
                                        <label htmlFor={`p${index}-age`} className="block text-xs font-medium text-gray-600">Umur</label>
                                        <input type="text" id={`p${index}-age`} value={person.age} onChange={e => updatePersonInfo(index, 'age', e.target.value)} className="w-full p-2 text-sm" placeholder="Contoh: 25"/>
                                    </div>
                                    <div>
                                        <label htmlFor={`p${index}-height`} className="block text-xs font-medium text-gray-600">Tinggi</label>
                                        <input type="text" id={`p${index}-height`} value={person.height} onChange={e => updatePersonInfo(index, 'height', e.target.value)} className="w-full p-2 text-sm" placeholder="Contoh: 175 cm"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                     {params.personInfo.length < 4 && (
                        <button onClick={addPerson} className="w-full btn-secondary font-semibold py-2 px-4 text-sm mt-2">+ Tambah Orang</button>
                    )}
                </div>
            </AccordionSection>

            <AccordionSection title="2. Referensi Pakaian" isOpen={openSection === 'pakaian'} onToggle={() => toggleSection('pakaian')}>
                 <div className="grid grid-cols-2 gap-3">
                     <div className="col-span-1 relative">
                        <ImageUploader id="clothing-upload" onChange={handleClothingFileChange} placeholderText="Unggah Pakaian" />
                        {isDescribingClothing && (<div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg"><div className="loader !w-5 !h-5 !border-2"></div></div>)}
                    </div>
                    <div className="col-span-1">
                         <textarea value={params.clothingPrompt} onChange={e => updateParam('clothingPrompt', e.target.value)} rows={3} className="w-full p-2 text-sm h-full" placeholder="Unggah gambar untuk deskripsi otomatis atau tulis manual di sini..."></textarea>
                    </div>
                 </div>
            </AccordionSection>
            
            <AccordionSection title="3. Konsep & Latar" badge={conceptsBadge} isOpen={openSection === 'konsep'} onToggle={() => toggleSection('konsep')}>
                <p className="text-xs text-gray-500 mb-3">Pilih 1 hingga 4 konsep.</p>
                <div className="grid grid-cols-4 gap-3">
                    {CONCEPTS.map(c => {
                        const isSelected = params.selectedConcepts.includes(c.id);
                        const isDisabled = !isSelected && params.selectedConcepts.length >= 4;
                        return (
                            <button 
                                key={c.id} 
                                onClick={() => handleConceptSelect(c.id)} 
                                disabled={isDisabled}
                                className={`concept-btn p-2 flex flex-col items-center justify-center gap-2 h-20 disabled:opacity-50 disabled:cursor-not-allowed ${isSelected ? 'active' : ''}`}
                            >
                                {CONCEPT_ICONS[c.id]}
                                <span className="text-xs font-semibold text-center">{c.name}</span>
                            </button>
                        )
                    })}
                </div>
                <div className="mt-4 space-y-4">
                    {params.selectedConcepts.map(conceptId => renderContextualSettings(conceptId))}
                </div>
            </AccordionSection>

            <AccordionSection title="4. Gaya & Detail" isOpen={openSection === 'gaya'} onToggle={() => toggleSection('gaya')}>
                 <div className="space-y-6">
                    {isManualImageMode && (
                        <div className="p-3 bg-blue-50 text-blue-800 rounded-lg text-sm border border-blue-200">
                            <p>Saat menggunakan mode 'Gambar Manual', pengaturan visual akan diabaikan dan diganti dengan gaya dari gambar konsep yang Anda unggah.</p>
                        </div>
                    )}
                    <div className={`transition-opacity ${isManualImageMode ? 'opacity-40 pointer-events-none' : ''}`}>
                        <h3 className="text-sm font-semibold mb-2 text-gray-700">Gaya Artistik</h3>
                        <StyleSelector styles={STYLES} selectedStyle={params.selectedStyle} onSelect={styleId => updateParam('selectedStyle', styleId)} />
                    </div>
                     <div>
                        <h3 className="text-sm font-semibold mb-2 text-gray-700">Pose</h3>
                        <textarea value={params.manualPosePrompt} onChange={e => updateParam('manualPosePrompt', e.target.value)} rows={3} className="w-full p-2 text-sm" placeholder="Contoh: Orang 1 tersenyum, Orang 2 melambaikan tangan..."></textarea>
                    </div>
                    <div className={`transition-opacity ${isManualImageMode ? 'opacity-40 pointer-events-none' : ''}`}>
                        <h3 className="text-sm font-semibold mb-2 text-gray-700">Pengaturan Visual</h3>
                        <div className="space-y-4">
                             <div><label className="block text-xs font-medium text-gray-600 mb-1">Framing</label><ButtonSelector options={[{value: 'closeup', label: 'Close-Up'},{value: 'medium', label: 'Medium'},{value: 'fullbody', label: 'Full Body'}]} selectedValue={params.cameraAngle} onSelect={value => updateParam('cameraAngle', value)} buttonClassName="text-sm py-2" gridCols="grid-cols-3" /></div>
                             <div className={params.selectedConcepts.length > 1 ? 'opacity-50' : ''}>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Jumlah Gambar {params.selectedConcepts.length > 1 ? '(1 per konsep)' : ''}</label>
                                <ButtonSelector 
                                    options={[{value: '1', label: '1'}, {value: '2', label: '2'}, {value: '3', label: '3'}, {value: '4', label: '4'}]} 
                                    selectedValue={String(params.numberOfImages)} 
                                    onSelect={value => {if(params.selectedConcepts.length <= 1) updateParam('numberOfImages', Number(value))}}
                                    buttonClassName="text-sm py-2" 
                                    gridCols="grid-cols-4"
                                />
                            </div>
                             <div><label className="block text-xs font-medium text-gray-600 mb-1">Rasio Aspek</label><ButtonSelector options={[{value: '1:1', label: '1:1'}, {value: '3:4', label: '3:4'}, {value: '4:5', label: '4:5'}, {value: '9:16', label: '9:16'}]} selectedValue={params.aspectRatio} onSelect={value => updateParam('aspectRatio', value)} buttonClassName="text-sm py-2" gridCols="grid-cols-4"/></div>
                             <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Efek Lensa & Kamera</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { id: 'bokeh', label: 'Bokeh' },
                                        { id: 'motion_blur', label: 'Motion Blur' },
                                        { id: 'lens_flare', label: 'Lens Flare' },
                                        { id: 'fisheye', label: 'Fisheye' },
                                        { id: 'tilt_shift', label: 'Tilt-Shift' },
                                    ].map(effect => (
                                        <button
                                            key={effect.id}
                                            onClick={() => handleEffectSelect(effect.id as CameraEffect)}
                                            className={`btn-secondary control-btn rounded-lg text-sm py-2 ${params.cameraEffects.includes(effect.id as CameraEffect) ? 'active' : ''}`}
                                        >
                                            {effect.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                     <div>
                        <h3 className="text-sm font-semibold mb-2 text-gray-700">Kontrol Fidelitas</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Kemiripan Wajah: <span className="font-semibold">{fidelityLabels.face[params.faceFidelity]}</span></label>
                                <input type="range" min="0" max="2" value={{'normal':0, 'high':1, 'max':2}[params.faceFidelity]} step="1" onChange={e => updateParam('faceFidelity', {0: 'normal', 1: 'high', 2: 'max'}[e.target.value] as 'normal' | 'high' | 'max')} className="w-full" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">Kemiripan Tubuh: <span className="font-semibold">{fidelityLabels.body[params.bodyFidelity]}</span></label>
                                <input type="range" min="0" max="2" value={{'auto':0, 'similar':1, 'very_similar':2}[params.bodyFidelity]} step="1" onChange={e => updateParam('bodyFidelity', {0: 'auto', 1: 'similar', 2: 'very_similar'}[e.target.value] as 'auto' | 'similar' | 'very_similar')} className="w-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </AccordionSection>

            <div className="pt-6">
                <button onClick={handleGenerateClick} disabled={isGenerating || isDescribing || isDescribingClothing} className="w-full btn-primary py-3 px-4 flex items-center justify-center text-base">
                    {isGenerating ? 'Generating...' : (isDescribing || isDescribingClothing) ? 'Menganalisis...' : 'Generate'}
                </button>
            </div>
        </div>
    );
};