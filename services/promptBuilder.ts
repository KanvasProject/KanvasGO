import { GenerationParams, WeddingAttire, ConceptId, CameraEffect } from '../types';
import { COSPLAY_CHARACTERS, STYLES } from '../constants';

const CONCEPT_DESCRIPTIONS: Record<string, string> = {
    studio: "A clean, professional studio photoshoot. The lighting is controlled and flattering.",
    photobox: "A fun, candid photoshoot inside a self-service photobooth.",
    k_idol: "A bright, clean K-Pop idol style photoshoot, reminiscent of a concept photo for an album release. The background is minimalist and clean.",
    seventeen_portrait: "Potret penuh seorang wanita berhijab berdiri dengan pose santai, satu tangan bertumpu pada lightstick raksasa bertuliskan SEVENTEEN. Gaya foto studio minimalis dengan latar belakang putih polos bersih, pencahayaan lembut dan seimbang. Wanita mengenakan hijab berwarna dusty pink, blus putih berlengan panjang, rompi denim biru muda dengan kancing depan, dan celana jeans lebar dengan detail pita kecil berwarna putih di sisi dan bagian bawah kaki. Sepatu sneakers warna pink muda serasi dengan hijab. Lightstick besar di sampingnya berbentuk tabung tinggi dengan kepala berbentuk bola bening berisi kristal berlian bercahaya biru, bagian bawah bergradasi warna biru muda ke pink pastel, terdapat logo SEVENTEEN di bagian tengah. Gaya foto fashion editorial yang bersih dan estetik. Rasio 9:16 (potret penuh). Sudut pandang sejajar mata, komposisi simetris. Pencahayaan lembut dan natural. Warna dominan: putih, biru muda, pink pastel. Detail tekstur kain jelas, fokus tajam pada wajah dan pakaian. Tidak ada bayangan keras, latar belakang tetap polos.",
    canyoning_prompt: "9:16 aspect ratio. Gambar potret penuh seorang wanita berhijab sedang melakukan aktivitas canyoning atau rappelling di depan air terjun yang deras. Ia tampak tersenyum ceria sambil menggenggam tali oranye dengan satu tangan dan memberi isyarat jempol serta shaka (🤙) dengan tangan lainnya. Wanita tersebut mengenakan pakaian wetsuit hitam ketat khusus olahraga air, lengkap dengan helm hitam, sarung tangan, sabuk pengaman, carabiner, dan pelindung lutut. Sepatunya berwarna hitam dengan sol tebal. Tubuhnya sedikit miring ke belakang dengan posisi tergantung di udara, sementara air terlihat menetes dari pakaian dan tali karena efek percikan air terjun di belakangnya. Latar belakang menampilkan air terjun besar dengan aliran air putih keabu-abuan yang deras, menciptakan suasana petualangan alami. Efek air yang memercik halus (mist effect) di sekitar model. Pencahayaan alami lembut dari atas, kontras tinggi antara pakaian hitam dan air terjun terang. Fokus tajam pada ekspresi wajah dan detail pakaian, dengan sedikit blur (bokeh) pada latar belakang air.",
    paragliding: "A thrilling, dynamic action shot of a person paragliding high above a stunning landscape. The paraglider's colorful canopy is fully inflated against a bright blue sky. The shot captures the sense of freedom and adventure, with a wide view of the ground below.",
    mirror_selfie: "A stylish mirror selfie taken by the person. They are holding a smartphone, which is visible in the shot. The mirror has an aesthetic frame (e.g., ornate, modern, or irregular). The focus is on the person's reflection and their outfit.",
    glass_garden: "An elegant portrait inside a stunning, modern glasshouse or conservatory. The architectural lines of the glass and steel structure are visible, and sunlight streams through the glass ceiling, creating beautiful, soft lighting.",
    desert_ride: "An adventurous portrait in a vast desert landscape with sand dunes. The subject is interacting with or near a camel adorned with colorful textiles. Cacti might be visible in the background, under a clear sky.",
    savanna: "A candid portrait in a vast savanna or field of tall grass.", 
    cloud_picnic: "A whimsical portrait in the sky, surrounded by fluffy white clouds against a bright blue backdrop.", 
    lake_relax: "A tranquil portrait by a calm lake, surrounded by lush green grass.", 
    oasis: "A magical portrait on a swing over emerald-turquoise water in a lush forest.", 
    lunar: "An elegant, dramatic portrait backlit by a large, glowing circle of light.", 
    winter: "A portrait in a vast, serene, snowy landscape.", 
    azure: "A portrait under a bright, clear blue sky.", 
    scholarly: "A portrait in a cozy, sunlit study room or library.", 
    blossom: "A beautiful close-up portrait framed by delicate blooming flowers.", 
    minimalist: "A high-fashion portrait in a minimalist studio with dramatic shadows.", 
    enchanted: "A portrait in a lush, magical garden with a whimsical and dreamlike atmosphere.",
    birthday: "A festive, happy birthday celebration photoshoot. The atmosphere is cheerful and celebratory, capturing a moment of joy.",
    mafia: "A dramatic, stylish portrait with a mafia or mobster theme. The mood is serious and powerful, often with vintage or noir-inspired elements. Lighting is typically high-contrast and cinematic.",
    cosplayer: "A portrait of the subject cosplaying as a famous anime character. The costume, hair, and pose should be accurate to the chosen character.",
    melamun_denim: "Potret seorang anak muda. Ia memiliki riasan natural, fokus pada kulit yang bersih, alis yang terawat, dan bibir berwarna lembut. Matanya tampak besar dan intens, menatap langsung ke kamera. Ia duduk dengan lengan dan kaki saling berdekatan. Kepalanya sedikit miring, bersandar di atas lututnya, menunjukkan ekspresi yang melamun, lembut, atau sedikit melankolis. Pose mengisi bagian tengah dan bawah frame. Ia mengenakan pakaian serba denim biru tua: kemeja atau jaket denim oversized dan celana jeans lebar (wide-leg). Framingnya medium close-up, dengan fokus utama pada orang tersebut dan posenya yang meringkuk. Sudut kamera setinggi mata atau sedikit lebih rendah, menciptakan nuansa intim. Depth of field sangat dangkal; subjek dalam fokus tajam, dan latar belakang memiliki efek bokeh yang kuat, menjadikan subjek satu-satunya yang jelas. Latar belakang didominasi oleh warna hijau tua dari semak-semak/pepohonan. Terdapat rumput-rumputan dan ilalang tinggi di kanan bawah, menutupi sebagian kecil wajah subjek, dan lebih banyak rumput di bagian tengah dan kiri, menambahkan tekstur alami.",
    sawah: "Potret medium shot dari pinggang ke atas, seorang pemuda yang tenang berdiri di tengah sawah hijau subur di bawah langit mendung. Ia mengenakan kemeja lengan panjang hitam dan headphone. Ia berdiri dengan tangan terbuka lebar dan kepala sedikit mendongak ke atas, mata terpejam, seolah merasakan musik dan angin sepoi-sepoi yang tenang. Suasananya damai dan reflektif. Pencahayaan lembut dan menyebar, khas hari mendung. Sudut kamera agak rendah dan terpusat pada subjek, menekankan lanskap terbuka di belakangnya. Latar belakang menunjukkan cakrawala yang jauh dengan pepohonan samar dan warna langit abu-abu dan biru yang kalem. Grading warna sinematik alami, depth of field dangkal, detail tinggi, tekstur realistis, rasio aspek 9:16, resolusi ultra tinggi.",
    graduation: "A formal and celebratory graduation photoshoot. The subject is wearing academic regalia (toga and cap). The setting captures a sense of accomplishment and pride.",
    wedding: "A beautiful and romantic (pre)wedding photoshoot of a couple, capturing their love and connection. The atmosphere is elegant and celebratory.",
    underwater: "A magical and serene scene beneath the sea surface. The subject is depicted floating gracefully among colorful coral reefs, exotic marine life, and sunlight piercing through the water creating beautiful visual effects.",
    retro_futurism: "A visual style that blends vintage aesthetics from the 5s to the 80s with science fiction elements. Imagine flying cars with classic designs, robot butlers, and glass-domed cities with a bright and optimistic color palette.",
    enchanted_tea_party: "A whimsical scene where the subject is enjoying a tea party in the middle of a magical forest or garden. The atmosphere is filled with flying lanterns, strange glowing plants, and perhaps some friendly fantasy creatures.",
    holographic_memory: "An emotional and atmospheric scene set on a rainy night in a city park. The main subject sits on a wet bench, looking downcast. Behind them stands a comforting, translucent, glowing holographic version of themselves, based on the provided reference photo. This hologram represents a memory or a supportive inner self. The ground is reflective from the rain, and distant streetlights create a beautiful bokeh effect. The mood is melancholic yet supportive, with dramatic lighting from the hologram and the environment.",
    jendela_senja: "A beautiful and aesthetic portrait of the subject in a cozy indoor setting. Golden hour sunlight streams through a window, casting soft yet defined shadows across the room and the subject, creating a calm, warm, and introspective atmosphere.",
    neon_ride: "A stylish, edgy portrait set in an urban environment at night. The scene is dramatically lit by vibrant neon lights, creating a cinematic and futuristic atmosphere. The subject is interacting with a cool vehicle.",
    urban_perspective: "An epic, dramatic portrait taken from an extremely low angle, looking up at the subject. They are standing on a city street, surrounded by towering skyscrapers that stretch towards the sky, creating a powerful sense of scale and perspective.",
    lofi_study: "A quiet, nostalgic, and cozy portrait set in a study-like environment. The atmosphere is calm and relaxed, with warm, soft lighting, reminiscent of a lo-fi chillhop music video. The focus is on a quiet moment of relaxation or contemplation.",
};

const CAMERA_EFFECT_KEYWORDS: Record<CameraEffect, string> = {
    bokeh: "shallow depth of field, creamy bokeh, f/1.4 aperture, background blur",
    motion_blur: "long exposure, motion blur, dynamic movement, panning shot",
    lens_flare: "anamorphic lens flare, cinematic sun flare, backlit",
    fisheye: "fisheye lens effect, wide-angle distortion, spherical perspective",
    tilt_shift: "tilt-shift photography, miniature faking, selective focus, diorama effect",
};

export const buildAdvancedPrompt = (params: GenerationParams & { selectedConcept: ConceptId }): string => {
    const {
        personInfo, selectedConcept, cameraAngle, cameraComposition,
        lightingStyle, faceFidelity, manualPosePrompt, bodyFidelity,
        studioBgColor, studioDecor, photoboxRoomColor, photoboxCameraMode,
        photoboxAccessories, kIdolColorTone, kIdolProps, manualMode, manualPrompt,
        clothingPrompt, negativePrompt, aspectRatio,
        mirrorSelfieLocation, paraglidingLocation, glassGardenPlantType, desertRideTimeOfDay,
        savannaTimeOfDay, cloudPicnicProps, lakeRelaxActivity, oasisFlora,
        lunarLightColor, azureCloudType, scholarlyLocation, blossomFlowerType,
        minimalistBgColor, minimalistShadows, enchantedGardenTheme,
        birthdayBg, birthdayLocation, birthdayDecor, birthdayPalette,
        cosplayerCharacter,
        graduationLocation, graduationTogaColor, graduationAccessories, graduationSchoolName,
        winterLocation, winterWeather, winterProps, 
        weddingAttire, weddingLocation, weddingJawaColor, weddingSundaColor, weddingBanjarColor, weddingMinangColor, weddingModernColor, weddingLocationDetail,
        mafiaEra, mafiaLocation,
        underwaterFauna, underwaterSetting, underwaterColor,
        retroFuturismEra, retroFuturismElements, retroFuturismLocation,
        enchantedTeaPartyTime, enchantedTeaPartyDetails, enchantedTeaPartyGuests,
        holographicColor, holographicWeather,
        jendelaSenjaLocation, jendelaSenjaElements, jendelaSenjaLight,
        neonRideCarType, neonRideLocation, neonRideColor,
        urbanPerspectiveBuildingStyle, urbanPerspectiveTimeOfDay, urbanPerspectiveCameraLens,
        lofiStudyLocation, lofiStudyActivity, lofiStudyWeather,
        cameraEffects,
        selectedStyle,
    } = params;

    const realismBoost = "hyperrealistic, professional DSLR photo, 85mm lens, sharp focus, extremely detailed, masterpiece, highest quality, detailed skin texture, intricate details";
    const fidelityLevels = {
        face: {
            normal: "a good resemblance to",
            high: "a very strong resemblance to",
            max: "an extremely faithful resemblance to, precisely capturing their facial features from"
        },
        body: {
            similar: "a similar body shape to that seen in",
            very_similar: "the exact body shape as seen in"
        },
    };

    let conceptText: string;

    if (selectedConcept === 'manual') {
        if (manualMode === 'prompt') {
            conceptText = manualPrompt.trim() ? manualPrompt : "A user-defined scene.";
        } else { 
            conceptText = `Replicate the style, mood, lighting, and overall concept of the provided concept reference image precisely. Adapt the subject from the main reference photo into this new scene. The scene should be described as: ${manualPrompt}`;
        }
    } else { conceptText = CONCEPT_DESCRIPTIONS[selectedConcept]; }
    
    // Append concept-specific details
    if (selectedConcept === 'studio') {
        conceptText += ` The studio background is a solid color: ${studioBgColor}.`;
        if (studioDecor.trim()) conceptText += ` Include these decorations in a minimalist way: ${studioDecor}.`;
    } else if (selectedConcept === 'photobox') {
        const cameraLenses = { normal: 'a standard camera lens', wide: 'a wide-angle camera lens', fisheye: 'a fisheye lens' };
        conceptText += ` The photobox room has ${photoboxRoomColor} colored walls. The photo is taken from the perspective of ${cameraLenses[photoboxCameraMode]}.`;
         if (photoboxAccessories.trim()) conceptText += ` The subject is using fun accessories like: ${photoboxAccessories}.`;
    } else if (selectedConcept === 'k_idol') {
        conceptText += ` The overall color palette and mood is dominated by these tones: ${kIdolColorTone}.`;
        if (kIdolProps.trim()) conceptText += ` Include props like: ${kIdolProps}.`;
    } else if (selectedConcept === 'mirror_selfie') {
        conceptText += ` The setting is a ${mirrorSelfieLocation}.`;
    } else if (selectedConcept === 'paragliding') {
        conceptText += ` The landscape below is a ${paraglidingLocation}.`;
    } else if (selectedConcept === 'glass_garden') {
        conceptText += ` It's filled with ${glassGardenPlantType}.`;
    } else if (selectedConcept === 'desert_ride') {
        conceptText += ` The time of day is ${desertRideTimeOfDay}.`;
    } else if (selectedConcept === 'savanna') {
        conceptText += ` The time of day is ${savannaTimeOfDay}.`;
    } else if (selectedConcept === 'cloud_picnic') {
        conceptText += ` They have props like ${cloudPicnicProps}.`;
    } else if (selectedConcept === 'lake_relax') {
        conceptText += ` The person is ${lakeRelaxActivity}.`;
    } else if (selectedConcept === 'oasis') {
        conceptText += ` The surrounding flora includes ${oasisFlora}.`;
    } else if (selectedConcept === 'lunar') {
        conceptText += ` The light color is a ${lunarLightColor}.`;
    } else if (selectedConcept === 'azure') {
        conceptText += ` The sky has ${azureCloudType}.`;
    } else if (selectedConcept === 'scholarly') {
        conceptText += ` The setting is ${scholarlyLocation}.`;
    } else if (selectedConcept === 'blossom') {
        conceptText += ` The flowers are specifically ${blossomFlowerType}.`;
    } else if (selectedConcept === 'minimalist') {
        conceptText += ` The background is a solid ${minimalistBgColor} color. The shadows are ${minimalistShadows} and well-defined.`;
    } else if (selectedConcept === 'enchanted') {
        conceptText += ` The garden has a ${enchantedGardenTheme} theme.`;
    } else if (selectedConcept === 'mafia') {
        conceptText += ` The setting is a ${mafiaLocation} during the ${mafiaEra}.`;
    } else if (selectedConcept === 'underwater') {
        conceptText += ` They are accompanied by ${underwaterFauna}. The setting is a ${underwaterSetting}. The water has a ${underwaterColor} hue.`;
    } else if (selectedConcept === 'retro_futurism') {
        conceptText += ` The specific era is ${retroFuturismEra}. Key futuristic elements include: ${retroFuturismElements}. The location is a ${retroFuturismLocation}.`;
    } else if (selectedConcept === 'enchanted_tea_party') {
        conceptText += ` The time of day is ${enchantedTeaPartyTime}. Special details for the party include: ${enchantedTeaPartyDetails}. Optional fantasy guests present are: ${enchantedTeaPartyGuests}.`;
    } else if (selectedConcept === 'holographic_memory') {
        conceptText += ` The weather is ${holographicWeather}. Behind the main subject (Person 1), there is a comforting, translucent, glowing holographic figure. **CRITICAL INSTRUCTION:** This holographic figure must have the exact same face, hair, and appearance as Person 1, based on their reference photo. The hologram is a memory or a spirit-like version of Person 1. The hologram emits a ${holographicColor} light, which illuminates the scene and the main subject. The holographic figure should have a supportive pose, such as a hand on Person 1's shoulder.`;
    } else if (selectedConcept === 'jendela_senja') {
        conceptText += ` The specific location is a ${jendelaSenjaLocation}. The scene is decorated with ${jendelaSenjaElements}. The lighting style is characterized by ${jendelaSenjaLight}.`;
    } else if (selectedConcept === 'neon_ride') {
        conceptText += ` The location is a ${neonRideLocation}. The subject is with a ${neonRideCarType}. The scene is illuminated by brilliant ${neonRideColor} neon lights.`;
    } else if (selectedConcept === 'urban_perspective') {
        conceptText += ` The camera is using a ${urbanPerspectiveCameraLens}. The architecture style is ${urbanPerspectiveBuildingStyle}. The time of day is ${urbanPerspectiveTimeOfDay}. The composition must be a dramatic worm's-eye view.`;
    } else if (selectedConcept === 'lofi_study') {
        conceptText += ` The location is a ${lofiStudyLocation}. The subject is ${lofiStudyActivity}. The lighting and weather outside is ${lofiStudyWeather}, creating a cozy indoor mood.`;
    } else if (selectedConcept === 'birthday') {
        conceptText += ` The scene is set at ${birthdayLocation}. The background is ${birthdayBg}. Key decorations include: ${birthdayDecor}. The dominant color palette is ${birthdayPalette}.`;
    } else if (selectedConcept === 'cosplayer') {
        const character = COSPLAY_CHARACTERS.find(c => c.id === cosplayerCharacter);
        if (character) {
             conceptText += ` The subject must be perfectly cosplaying as ${character.name}.`;
        }
    } else if (selectedConcept === 'graduation') {
        conceptText += ` The photoshoot is set at: ${graduationLocation}.`;
        conceptText += ` The subject wears a ${graduationTogaColor} academic gown and cap.`;
        if (graduationAccessories.trim()) {
            conceptText += ` Key props or actions include: ${graduationAccessories}.`;
        }
        if (graduationSchoolName.trim()) {
            conceptText += ` A subtle hint of their institution, ${graduationSchoolName}, can be included if natural.`;
        }
    } else if (selectedConcept === 'winter') {
        conceptText += ` The scene is set in: ${winterLocation}.`;
        conceptText += ` The weather and atmosphere are: ${winterWeather}.`;
        if (winterProps.trim()) {
            conceptText += ` Key accessories or props include: ${winterProps}.`;
        }
    } else if (selectedConcept === 'wedding') {
        const locationDescriptions = {
            pelaminan_indoor: 'in front of a lavish indoor wedding stage (pelaminan) decorated with beautiful flowers and elegant lighting',
            pelaminan_outdoor: 'in front of a romantic outdoor wedding stage (pelaminan) set in a beautiful garden or natural landscape',
            studio: 'in a professional photo studio'
        };
        conceptText += ` The setting is ${locationDescriptions[weddingLocation]}.`;
        if (weddingLocationDetail.trim()) {
            conceptText += ` Specific details for the location and decorations: ${weddingLocationDetail}.`;
        }
    }
    
    let clothingInstruction: string;
    const conceptHasFixedAttire = ['cosplayer', 'graduation', 'wedding'].includes(selectedConcept);

    if (clothingPrompt.trim() && !conceptHasFixedAttire) {
        clothingInstruction = `The subject must be wearing: ${clothingPrompt}. This description is the single source of truth for clothing; ignore any clothing seen in the main reference photos.`;
    } else if (selectedConcept === 'cosplayer') {
        const character = COSPLAY_CHARACTERS.find(c => c.id === cosplayerCharacter);
        clothingInstruction = character 
            ? `The subject must be wearing the exact costume of ${character.description}. Ignore any clothing from the reference photos.`
            : 'The subject should wear casual, stylish clothing that matches the theme.';
    } else if (selectedConcept === 'graduation') {
        clothingInstruction = `The subject is wearing a ${graduationTogaColor} graduation gown and cap. This is the primary outfit. Ignore any other clothing instructions or reference images for clothing.`
    } else if (selectedConcept === 'wedding') {
        const attireDescriptions: Record<WeddingAttire, string> = {
            jas_gaun: "wearing a modern, elegant wedding outfit. For a man, a sharp suit or tuxedo. For a woman, a beautiful wedding gown",
            jawa: "wearing traditional Javanese wedding attire, such as Jawi Jangkep for the groom and a detailed Kebaya or Dodotan for the bride, complete with intricate Paes makeup",
            sunda: "wearing traditional Sundanese wedding attire, characterized by the bride's intricate Siger crown and a beautiful Kebaya, and the groom's sophisticated suit",
            banjar: "wearing magnificent traditional Banjarese wedding attire from South Kalimantan, known for its vibrant colors, heavy gold embroidery, and elaborate headdresses",
            minang: "wearing traditional Minangkabau wedding attire from West Sumatra, famous for the bride's grand golden Suntiang headdress and the groom's elegant attire"
        };
         const attireColorMap = {
            jawa: weddingJawaColor,
            sunda: weddingSundaColor,
            banjar: weddingBanjarColor,
            minang: weddingMinangColor,
            jas_gaun: weddingModernColor,
        };
        const attireColor = attireColorMap[weddingAttire as keyof typeof attireColorMap] || weddingModernColor;
        clothingInstruction = `The ${personInfo.length > 1 ? 'couple' : 'subject'} must be ${attireDescriptions[weddingAttire]}. **CRITICAL:** The dominant color palette for the attire is **${attireColor}**. Ignore any other clothing instructions or references.`;
    } else {
        clothingInstruction = 'The subject should wear casual, stylish clothing that matches the theme.';
    }

    const faceFidelityText = fidelityLevels.face[faceFidelity];
    const similarityInstructions = personInfo.map((p, index) => {
        const p_info = (p.age.trim() && p.height.trim()) 
            ? ` (around ${p.age.trim()} years old, height approx. ${p.height.trim()})` 
            : '';
        return `Person ${index + 1}${p_info} in the image must have ${faceFidelityText} their corresponding reference photo.`;
    }).join(' ');
    
    const bodyInstruction = bodyFidelity !== 'auto' ? `Their body shape should be ${fidelityLevels.body[bodyFidelity as 'similar' | 'very_similar']} their reference photo.` : '';

    const poseInstruction = manualPosePrompt.trim() 
        ? `The pose must be: "${manualPosePrompt.trim()}".` 
        : `Their pose is natural and relaxed, fitting the scene.`;

    const useVisualSettings = !(selectedConcept === 'manual' && manualMode === 'image');
    const style = STYLES.find(s => s.id === selectedStyle);
    const styleKeywords = style ? style.keywords : '';
    
    const promptParts = [
        `**Primary Goal:** Create a single, ultra-detailed image of ${personInfo.length > 1 ? `${personInfo.length} people` : 'a person'}.`,
        `**Scene & Concept:**\n${conceptText}`,
        `**Subject Likeness & Details:**\n- ${similarityInstructions}\n- ${bodyInstruction}`,
        `**Clothing:**\n- ${clothingInstruction}`,
        `**Pose:**\n- ${poseInstruction}`,
        `**Artistic & Technical Style:**\n- Overall Style: ${realismBoost}, ${styleKeywords}.`
    ];

    if (useVisualSettings) {
        promptParts.push(`- Framing: This is a ${cameraAngle} shot.`);
        promptParts.push(`- Camera Angle: The shot is from a ${cameraComposition} perspective.`);
        if (lightingStyle !== 'auto') {
            promptParts.push(`- Lighting: Use ${lightingStyle} lighting.`);
        }
        if (cameraEffects && cameraEffects.length > 0) {
            const effectsKeywords = cameraEffects.map(effect => CAMERA_EFFECT_KEYWORDS[effect]).join(', ');
            promptParts.push(`- Camera & Lens Effects: Apply these effects: ${effectsKeywords}.`);
        }
        promptParts.push(`- Aspect Ratio: ${aspectRatio}.`);
    }

    let prompt = promptParts.join('\n\n');
    
    if (negativePrompt.trim()) {
        prompt += `\n\n**Negative Prompt (what to avoid):** ${negativePrompt.trim()}`;
    }

    return prompt.replace(/(\r\n|\n|\r)/gm, " ").replace(/\s+/g, ' ');
};