import { GoogleGenAI, Modality, GenerateContentResponse, Type } from '@google/genai';
import { GenerationResult, GenerationParams, ConceptId } from '../types';

// fix: Per guidelines, API key must be from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
});

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const describeClothing = async (base64Image: string): Promise<string | null> => {
    try {
        const imagePart = {
            inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image,
            },
        };
        const textPart = {
            text: "You are an expert fashion stylist. Analyze the clothing in this image and generate a single, concise, and descriptive paragraph in Indonesian. Describe the clothing's type, style, color, pattern, and material. Focus only on the clothes. Example: 'Sebuah gaun musim panas selutut berwarna biru langit dengan motif bunga aster putih kecil, terbuat dari bahan katun yang ringan dan sejuk.'"
        };

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        clothingDescription: {
                            type: Type.STRING,
                            description: "A detailed, single-paragraph description of the clothing item(s) in Indonesian."
                        }
                    },
                    required: ['clothingDescription']
                }
            }
        });

        const jsonString = response.text;
        if (jsonString) {
            const jsonObject = JSON.parse(jsonString);
            return jsonObject.clothingDescription || null;
        }
        return null;
    } catch (error) {
        console.error("Error describing clothing:", error);
        return null;
    }
};

export const describeImage = async (base64Image: string): Promise<string | null> => {
    try {
        const imagePart = {
            inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image,
            },
        };
        const textPart = {
            text: "Analyze this image and generate a detailed, structured JSON prompt for an AI image generator. Act as an expert art director. Fill out all fields of the JSON schema with rich, descriptive language in Indonesian. The JSON should be a complete and effective prompt to recreate a similar image."
        };

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        subjectDescription: {
                            type: Type.STRING,
                            description: "Deskripsi detail subjek utama, termasuk penampilan, pakaian, pose, dan ekspresi."
                        },
                        background: {
                            type: Type.STRING,
                            description: "Deskripsi detail latar belakang dan lingkungan."
                        },
                        artStyle: {
                            type: Type.STRING,
                            description: "Gaya artistik gambar (misalnya, fotorealistik, anime, cat air, lukisan cat minyak)."
                        },
                        lighting: {
                            type: Type.STRING,
                            description: "Deskripsi pencahayaan, termasuk sumber, kualitas, dan suasana (misalnya, cahaya alami yang lembut, pencahayaan sinematik yang dramatis, golden hour)."
                        },
                        colors: {
                            type: Type.STRING,
                            description: "Deskripsi palet warna dominan atau warna-warna penting tertentu dalam gambar."
                        },
                        composition: {
                            type: Type.STRING,
                            description: "Deskripsi bidikan kamera, sudut, dan komposisi (misalnya, close-up, setinggi mata, aturan sepertiga, sudut belanda)."
                        },
                        additionalDetails: {
                            type: Type.STRING,
                            description: "Detail, kata kunci, atau elemen penting lainnya yang berkontribusi pada gambar secara keseluruhan."
                        }
                    },
                    required: ['subjectDescription', 'background', 'artStyle', 'lighting', 'colors', 'composition', 'additionalDetails']
                }
            }
        });

        // The response text will be a JSON string. Let's parse and re-stringify it for pretty printing.
        const jsonString = response.text;
        if (jsonString) {
            try {
                const jsonObject = JSON.parse(jsonString);
                return JSON.stringify(jsonObject, null, 2); // Pretty print with 2 spaces
            } catch (e) {
                console.error("Failed to parse JSON response from AI:", e);
                return jsonString; // Return as-is if parsing fails
            }
        }
        return null;
    } catch (error) {
        console.error("Error describing image:", error);
        return null;
    }
};

export const callGenerationAPI = async (
    prompt: string,
    params: GenerationParams & { selectedConcept: ConceptId }
): Promise<GenerationResult | null> => {
    const { files, base64, selectedConcept, manualMode } = params;
    const MAX_RETRIES = 5;
    let attempt = 0;
    let delay = 1000; // start with 1 second

    while (attempt < MAX_RETRIES) {
        try {
            const parts: any[] = [{ text: prompt }];

            for (let i = 0; i < files.face.length; i++) {
                const file = files.face[i];
                if (file) {
                    parts.push({ text: `\n\nReference for Person ${i + 1}:` });
                    const b64 = base64.face[i] || await toBase64(file);
                    parts.push({ inlineData: { mimeType: file.type, data: b64 } });
                }
            }

            if (selectedConcept === 'manual' && manualMode === 'image' && files.manualConcept) {
                 parts.push({ text: "\n\nCRITICAL Reference for overall concept, style, and lighting:" });
                parts.push({ inlineData: { mimeType: files.manualConcept.type, data: base64.manualConcept || await toBase64(files.manualConcept) } });
            }

            // fix: Per guidelines, do not define model first. Call ai.models.generateContent with model name.
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts },
                config: {
                    responseModalities: [Modality.IMAGE, Modality.TEXT],
                },
            });
            
            const imagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);

            if (imagePart && imagePart.inlineData) {
                const base64Data = imagePart.inlineData.data;
                return {
                    imageUrl: `data:${imagePart.inlineData.mimeType};base64,${base64Data}`,
                    prompt,
                };
            } else {
                 console.error("No image data found in API response. Full response:", JSON.stringify(response, null, 2));
                 return null;
            }

        } catch (error: any) {
            const errorMessage = String(error?.message || '');
            if (errorMessage.includes('429') && errorMessage.includes('RESOURCE_EXHAUSTED')) {
                attempt++;
                if (attempt >= MAX_RETRIES) {
                    console.error(`API call failed after ${MAX_RETRIES} retries due to rate limiting.`, error);
                    alert("Server sedang sibuk. Harap tunggu sejenak sebelum mencoba lagi.");
                    return null;
                }
                console.warn(`Rate limit hit. Retrying in ${delay / 1000}s... (Attempt ${attempt})`);
                await sleep(delay);
                delay *= 2; // Exponential backoff
            } else {
                console.error("Error calling Gemini API:", error);
                return null;
            }
        }
    }
    return null;
};