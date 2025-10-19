import { GoogleGenAI, Modality } from "@google/genai";
import { RenderOptions, Resolution } from '../types';
import { EXTERIOR_CAMERA_ANGLES } from "../constants";

// Assumes API_KEY is set in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

// Helper function to convert file to base64
export const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

const getResolutionPromptText = (resolution: Resolution): string => {
    switch (resolution) {
        case 'hd':
            return 'high-definition (HD, 1080p equivalent) quality';
        case '4k':
            return 'ultra-high-definition (4K) quality with fine details';
        case 'standard':
        default:
            return 'standard quality';
    }
};

export const generateRender = async (
  rawImageFile: File,
  options: RenderOptions
): Promise<string> => {
  try {
    const imagePart = await fileToGenerativePart(rawImageFile);
    const resolutionText = getResolutionPromptText(options.resolution);
    
    let prompt: string;

    if (options.generationMode === 'custom' && options.customPrompt.trim() !== '') {
        prompt = `
            Act as an expert architectural visualizer.
            Take the user's uploaded image and re-render it strictly following these instructions:
            "${options.customPrompt}"
            Crucially, maintain the core structure and shape of the building from the original image. Only modify the style, materials, and environment as described.
            Ensure the final image has an aspect ratio close to ${options.aspectRatio}.
            Produce a high-quality, architectural render in ${resolutionText}.
        `;
    } else if (options.mode === 'multi-angle-view') {
        prompt = `
            Act as an expert architectural visualizer creating a multi-angle shot composition.
            Your task is to generate synchronized multi-angle camera views of the uploaded scene and present them as a single, clean 2x2 grid image.

            **Strict Requirements:**
            1.  **Output Format:** A single image file containing a 2x2 grid of four distinct camera views.
            2.  **Structural Integrity:** Keep the same architectural structure, proportions, and spatial composition as the reference image in ALL views.
            3.  **Camera Movement:** The camera position should change for each view (e.g., a slightly rotated view, a lower angle, a detail shot, a wider perspective). However, the geometry, layout, and scale of all elements must remain identical.
            4.  **Visual Consistency:** Maintain consistent lighting direction, material texture, and environmental tone across all four views, based on the original image.
            5.  **Perspective Accuracy:** Ensure all shots preserve the same perspective accuracy, depth scale, and relative object placement.
            6.  **Final Quality:** The composite image must be an ultra-realistic render with perfect visual continuity between the angles, generated in ${resolutionText}. Do not add any text or borders to the grid.
            7.  **Aspect Ratio:** The final composite image should be close to a ${options.aspectRatio} aspect ratio.
        `;
    } else {
        const selectedAngle = options.exteriorAngle && options.exteriorAngle !== 'auto'
            ? EXTERIOR_CAMERA_ANGLES.find(a => a.key === options.exteriorAngle)
            : null;

        if (options.mode === 'exterior' && selectedAngle) {
            prompt = `${selectedAngle.prompt}\n\nFinal Output Quality: Render in ${resolutionText}.`;
        } else {
            let styleDescription: string;
            switch (options.style) {
                // INTERIOR STYLES
                case 'modern-minimalist-interior':
                    styleDescription = 'Modern minimalist living room with clean lines, neutral tones, and open layout. Light wood furniture, smooth textures, natural sunlight through large windows. Photorealistic render with soft shadows.';
                    break;
                case 'scandinavian-interior':
                    styleDescription = 'Scandinavian interior with white walls, light wood flooring, cozy fabrics, and pastel accents. Simple furniture, plants, and natural daylight. Bright soft rendering.';
                    break;
                case 'modern-luxury-interior':
                    styleDescription = 'Luxury modern living room with marble floors, gold accents, velvet sofa, and chandelier. Floor-to-ceiling windows, soft ambient lighting, ultra-realistic textures.';
                    break;
                case 'japanese-zen-interior':
                    styleDescription = 'Japanese Zen interior with tatami mats, sliding shoji doors, and low wooden table. Natural light, bonsai plant, and peaceful minimalist design.';
                    break;
                case 'classic-european-interior':
                    styleDescription = 'Classic European interior with ornate molding, vintage furniture, and marble fireplace. Warm lighting, rich textures, and elegant symmetry. Rendered in cinematic tone.';
                    break;
                case 'industrial-loft-interior':
                    styleDescription = 'Industrial loft living space with exposed brick, metal beams, and concrete floor. Large windows, modern furniture, moody lighting. Photorealistic 3D rendering.';
                    break;
                case 'tropical-resort-interior':
                    styleDescription = 'Tropical resort bedroom with wooden ceiling fan, open-air balcony, rattan furniture, and lush plants. Warm sunset tone and natural materials.';
                    break;
                case 'mediterranean-interior':
                    styleDescription = 'Mediterranean living room with arched doorways, white stucco walls, terracotta tiles, and rustic wood beams. Blue accent decor and bright natural sunlight.';
                    break;
                case 'contemporary-dark-mood-interior':
                    styleDescription = 'Dark contemporary interior with black walls, sleek furniture, LED accent lights, and marble finishes. Moody cinematic lighting and reflections.';
                    break;
                case 'rustic-farmhouse-interior':
                    styleDescription = 'Rustic farmhouse kitchen with wooden beams, vintage cabinets, warm lighting, and natural stone textures. Cozy nostalgic atmosphere rendered in 8K realism.';
                    break;

                // EXTERIOR STYLES
                case 'tropical-modern-exterior':
                    styleDescription = 'Tropical modern house exterior, a-frame roof, wooden louver sun shade, surrounded by lush jungle, photorealistic render, cinematic lighting.';
                    break;
                case 'modern-minimalist-exterior':
                    styleDescription = 'A modern minimalist house with flat roofs, white concrete walls, and large glass panels. Surrounded by a small green garden and stone pathways. Rendered in photorealistic daylight with soft natural shadows.';
                    break;
                case 'scandinavian-exterior':
                    styleDescription = 'A Scandinavian-style house with wooden facade, sloped roof, and large windows. Clean geometry, simple design, and surrounded by pine trees or snow. Bright soft daylight, realistic textures.';
                    break;
                case 'modern-luxury-exterior':
                    styleDescription = 'A luxury modern villa with infinity pool, glass walls, marble and steel materials. Elegant landscaping, sunset reflections, cinematic ultra-realistic rendering.';
                    break;
                case 'japanese-zen-exterior':
                    styleDescription = 'A traditional Japanese house with wooden beams, sliding doors, and stone garden. Include koi pond and bamboo plants. Soft morning light with misty atmosphere.';
                    break;
                case 'classic-european-exterior':
                    styleDescription = 'A European classic mansion with columns, arches, and detailed facade. Surrounded by trimmed garden, fountain, and stone pathways. Golden-hour lighting and cinematic realism.';
                    break;
                case 'industrial-loft-exterior':
                    styleDescription = 'An industrial-style exterior with exposed brick walls, steel beams, and tall windows. Urban warehouse converted to modern loft. Rendered in realistic evening light.';
                    break;
                case 'tropical-resort-exterior':
                    styleDescription = 'A tropical villa near the ocean with palm trees, infinity pool, and open layout. Wooden structure and warm sunset glow. Ultra-realistic render with ocean reflection.';
                    break;
                case 'mediterranean-exterior':
                    styleDescription = 'A Mediterranean villa with white plaster walls, curved roofs, and blue shutters. Surrounded by olive trees and sea view. Bright sunlight, crisp textures.';
                    break;
                case 'contemporary-dark-mood-exterior':
                    styleDescription = 'A contemporary home with dark facade, glass panels, and minimal landscaping. Rendered at night with warm glowing interior lights. Cinematic reflections and moody lighting.';
                    break;
                case 'rustic-farmhouse-exterior':
                    styleDescription = 'A countryside farmhouse with wooden walls, stone chimney, and wide fields. Cozy warm tones, golden sunset atmosphere.';
                    break;
                default:
                    styleDescription = `Artistic Style: ${options.style}. Dominant Material: ${options.material}.`;
                    break;
            }

            prompt = `
              Render this architectural image with the following specifications:
              - Scene Type: ${options.mode} view.
              - ${styleDescription}
              - Lighting Condition: ${options.lighting}.
              - Aspect Ratio: The final image should be close to a ${options.aspectRatio} aspect ratio.
              - Output Quality: Render in ${resolutionText}.
              Crucially, you must preserve the fundamental architectural shape and layout from the original image. Your task is to enhance it with the specified style, materials, and lighting, not to change the structure.
              Please produce a high-quality, photorealistic architectural render.
            `;
        }
    }

    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    throw new Error("No image was generated. The response did not contain image data.");

  } catch (error) {
    console.error("Error generating render with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate render: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the render.");
  }
};


export const modifyArchitecturalRender = async (
  currentImageFile: File,
  modificationPrompt: string
): Promise<string> => {
  try {
    const imagePart = await fileToGenerativePart(currentImageFile);

    const fullPrompt = `
      Act as an expert interior designer. You are given an existing room render and a specific task.
      Your task is: "${modificationPrompt}"
      You must strictly follow the instructions while preserving the overall room structure, walls, windows, and camera angle. Only change the specified elements.
      Produce a new high-quality, photorealistic render with the requested modifications.
    `;
    const textPart = { text: fullPrompt };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    
    throw new Error("No modified image was generated.");

  } catch (error) {
    console.error("Error modifying render with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to modify render: ${error.message}`);
    }
    throw new Error("An unknown error occurred while modifying the render.");
  }
};