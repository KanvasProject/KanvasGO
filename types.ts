export interface GenerationResult {
    imageUrl: string;
    prompt: string;
}

export interface ProgressState {
    text: string;
}

export interface AppState {
    isLoading: boolean;
    isGeneratingVariations: boolean;
    isDescribing: boolean; // For describing manual concept image
    results: GenerationResult[];
    variations: GenerationResult[];
    progress: ProgressState;
    currentView: 'initial' | 'loading' | 'result';
}

export interface PersonInfo {
    id: string; // Unique ID for React key purposes
    age: string;
    height: string;
}

export interface Style {
    id: string;
    name: string;
    previewUrl: string; // URL to a representative image of the style
    keywords: string;
}

export type ConceptId = 'manual' | 'studio' | 'photobox' | 'k_idol' | 'seventeen_portrait' | 'canyoning_prompt' | 'mirror_selfie' | 'paragliding' | 'glass_garden' | 'desert_ride' | 'savanna' | 'cloud_picnic' | 'lake_relax' | 'oasis' | 'lunar' | 'winter' | 'azure' | 'scholarly' | 'blossom' | 'minimalist' | 'enchanted' | 'birthday' | 'mafia' | 'cosplayer' | 'graduation' | 'melamun_denim' | 'wedding' | 'sawah' | 'underwater' | 'retro_futurism' | 'enchanted_tea_party' | 'holographic_memory' | 'jendela_senja' | 'neon_ride' | 'urban_perspective' | 'lofi_study';
export type CameraAngle = 'closeup' | 'medium' | 'fullbody';
export type CameraComposition = 'eyelevel' | 'lowangle' | 'highangle' | 'dutchangle' | 'wormseye' | 'birdseye';
export type LightingStyle = 'auto' | 'natural' | 'cinematic' | 'soft' | 'dramatic';
export type AspectRatio = '1:1' | '3:4' | '4:5' | '9:16' | '16:9' | '4:3';
export type FaceFidelity = 'normal' | 'high' | 'max';
export type BodyFidelity = 'auto' | 'similar' | 'very_similar';
export type ManualMode = 'prompt' | 'image';
export type PhotoboxCamera = 'normal' | 'wide' | 'fisheye';
export type WeddingAttire = 'jas_gaun' | 'jawa' | 'sunda' | 'banjar' | 'minang';
export type WeddingLocation = 'pelaminan_indoor' | 'pelaminan_outdoor' | 'studio';
export type CameraEffect = 'bokeh' | 'motion_blur' | 'lens_flare' | 'fisheye' | 'tilt_shift';


export interface Concept {
    id: ConceptId;
    name: string;
}

export interface UploadedFile {
    file: File;
    base64: string;
}

export interface GenerationParams {
    personInfo: PersonInfo[];
    selectedConcepts: ConceptId[];
    cameraAngle: CameraAngle;
    cameraComposition: CameraComposition;
    lightingStyle: LightingStyle;
    aspectRatio: AspectRatio;
    faceFidelity: FaceFidelity;
    manualPosePrompt: string;
    bodyFidelity: BodyFidelity;
    studioBgColor: string;
    studioDecor: string;
    photoboxRoomColor: string;
    photoboxCameraMode: PhotoboxCamera;
    photoboxAccessories: string;
    kIdolColorTone: string;
    kIdolProps: string;
    mirrorSelfieLocation: string;
    paraglidingLocation: string;
    glassGardenPlantType: string;
    desertRideTimeOfDay: string;
    savannaTimeOfDay: string;
    cloudPicnicProps: string;
    lakeRelaxActivity: string;
    oasisFlora: string;
    lunarLightColor: string;
    azureCloudType: string;
    scholarlyLocation: string;
    blossomFlowerType: string;
    minimalistBgColor: string;
    minimalistShadows: 'soft' | 'hard' | 'dramatic';
    enchantedGardenTheme: string;
    mafiaEra: string;
    mafiaLocation: string;
    underwaterFauna: string;
    underwaterSetting: string;
    underwaterColor: string;
    retroFuturismEra: string;
    retroFuturismElements: string;
    retroFuturismLocation: string;
    enchantedTeaPartyTime: string;
    enchantedTeaPartyDetails: string;
    enchantedTeaPartyGuests: string;
    holographicColor: string;
    holographicWeather: string;
    jendelaSenjaLocation: string;
    jendelaSenjaElements: string;
    jendelaSenjaLight: string;
    neonRideCarType: string;
    neonRideLocation: string;
    neonRideColor: string;
    urbanPerspectiveBuildingStyle: string;
    urbanPerspectiveTimeOfDay: string;
    urbanPerspectiveCameraLens: string;
    lofiStudyLocation: string;
    lofiStudyActivity: string;
    lofiStudyWeather: string;
    manualMode: ManualMode;
    manualPrompt: string;
    clothingPrompt: string;
    negativePrompt: string;
    birthdayBg: string;
    birthdayLocation: string;
    birthdayDecor: string;
    birthdayPalette: string;
    cosplayerCharacter: string;
    graduationLocation: string;
    graduationTogaColor: string;
    graduationAccessories: string;
    graduationSchoolName: string;
    winterLocation: string;
    winterWeather: string;
    winterProps: string;
    weddingAttire: WeddingAttire;
    weddingLocation: WeddingLocation;
    weddingJawaColor: string;
    weddingSundaColor: string;
    weddingBanjarColor: string;
    weddingMinangColor: string;
    weddingModernColor: string;
    weddingLocationDetail: string;
    cameraEffects: CameraEffect[];
    selectedStyle: string; // ID of the selected style
    numberOfImages: number;
    files: {
        face: (File | null)[];
        manualConcept: File | null;
    };
    base64: {
        face: (string | null)[];
        manualConcept: string | null;
    };
}