// FIX: Resolved circular dependency and export errors by defining and exporting all necessary types. The constant arrays were moved to `constants.ts`.
export type RenderMode = 'interior' | 'exterior' | 'aerial' | 'multi-angle-view';

export type Style = 
  'photorealistic' | 'concept-art' | 'minimalist' | 'brutalist' | 'post-modern' | 
  // Interior
  'modern-minimalist-interior' | 'scandinavian-interior' | 'modern-luxury-interior' | 
  'japanese-zen-interior' | 'classic-european-interior' | 'industrial-loft-interior' | 
  'tropical-resort-interior' | 'mediterranean-interior' | 'contemporary-dark-mood-interior' | 
  'rustic-farmhouse-interior' |
  // Exterior
  'tropical-modern-exterior' | 'modern-minimalist-exterior' | 
  'scandinavian-exterior' | 'modern-luxury-exterior' | 'japanese-zen-exterior' | 
  'classic-european-exterior' | 'industrial-loft-exterior' | 'tropical-resort-exterior' | 
  'mediterranean-exterior' | 'contemporary-dark-mood-exterior' | 'rustic-farmhouse-exterior';

export type Material = 'concrete' | 'wood' | 'glass' | 'steel' | 'brick';

export type Lighting = 'daylight' | 'golden-hour' | 'blue-hour' | 'night';

export type AspectRatio = '16:9' | '1:1' | '9:16' | '4:3';

export type Resolution = 'standard' | 'hd' | '4k';

export type GenerationMode = 'preset' | 'custom';

export type ModificationPromptKey = 'replace-chairs' | 'replace-bed' | 'replace-lighting' | 'replace-all-scandinavian';

export interface ModificationOption {
  key: ModificationPromptKey;
  label: string;
  prompt: string;
}

export type ExteriorAngleKey = 
  'auto' |
  'front-view' | 'left-3-4-view' | 'right-3-4-view' | 'drone-aerial-view' |
  'low-angle-view' | 'close-up-detail' | 'framed-foliage' | 'inside-out-view' |
  'night-view' | 'panoramic-wide-view';

export interface ExteriorAngleOption {
  key: ExteriorAngleKey;
  label: string;
  prompt: string;
}

export interface RenderOptions {
  mode: RenderMode;
  style: Style;
  material: Material;
  lighting: Lighting;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  generationMode: GenerationMode;
  customPrompt: string;
  exteriorAngle: ExteriorAngleKey;
}