// FIX: Moved constant arrays from types.ts to constants.ts and imported types to resolve circular dependencies and export errors.
import { RenderMode, Style, Material, Lighting, AspectRatio, Resolution, ModificationOption, ExteriorAngleOption } from './types';

export const RENDER_MODES: { value: RenderMode; label: string }[] = [
  { value: 'interior', label: 'Nội thất (Interior)' },
  { value: 'exterior', label: 'Ngoại thất (Exterior)' },
  { value: 'aerial', label: 'Trên không (Aerial View)' },
  { value: 'multi-angle-view', label: 'Phối cảnh đa góc (Multi-Angle)' },
];

export const STYLES: { value: Style; label: string; modes: RenderMode[] }[] = [
  // Generic
  { value: 'photorealistic', label: 'Chân thực (Photorealistic)', modes: ['interior', 'exterior', 'aerial'] },
  { value: 'concept-art', label: 'Nghệ thuật ý tưởng (Concept Art)', modes: ['interior', 'exterior', 'aerial'] },
  { value: 'minimalist', label: 'Tối giản (Minimalist)', modes: ['interior', 'exterior'] },
  { value: 'brutalist', label: 'Thô mộc (Brutalist)', modes: ['exterior'] },
  { value: 'post-modern', label: 'Hậu hiện đại (Post-modern)', modes: ['interior', 'exterior'] },
  
  // Interior Specific
  { value: 'modern-minimalist-interior', label: 'Nội thất Tối giản Hiện đại', modes: ['interior'] },
  { value: 'scandinavian-interior', label: 'Nội thất Scandinavian', modes: ['interior'] },
  { value: 'modern-luxury-interior', label: 'Nội thất Sang trọng Hiện đại', modes: ['interior'] },
  { value: 'japanese-zen-interior', label: 'Nội thất Zen Nhật Bản', modes: ['interior'] },
  { value: 'classic-european-interior', label: 'Nội thất Cổ điển Châu Âu', modes: ['interior'] },
  { value: 'industrial-loft-interior', label: 'Nội thất Industrial Loft', modes: ['interior'] },
  { value: 'tropical-resort-interior', label: 'Nội thất Resort Nhiệt đới', modes: ['interior'] },
  { value: 'mediterranean-interior', label: 'Nội thất Địa Trung Hải', modes: ['interior'] },
  { value: 'contemporary-dark-mood-interior', label: 'Nội thất Đương đại (Tối)', modes: ['interior'] },
  { value: 'rustic-farmhouse-interior', label: 'Nội thất Nông trại (Mộc mạc)', modes: ['interior'] },

  // Exterior Specific
  { value: 'tropical-modern-exterior', label: 'Ngoại thất Hiện đại Nhiệt đới', modes: ['exterior', 'aerial'] },
  { value: 'modern-minimalist-exterior', label: 'Ngoại thất Tối giản Hiện đại', modes: ['exterior', 'aerial'] },
  { value: 'scandinavian-exterior', label: 'Ngoại thất Bắc Âu', modes: ['exterior', 'aerial'] },
  { value: 'modern-luxury-exterior', label: 'Ngoại thất Sang trọng Hiện đại', modes: ['exterior', 'aerial'] },
  { value: 'japanese-zen-exterior', label: 'Ngoại thất Zen Nhật Bản', modes: ['exterior', 'aerial'] },
  { value: 'classic-european-exterior', label: 'Ngoại thất Cổ điển Châu Âu', modes: ['exterior', 'aerial'] },
  { value: 'industrial-loft-exterior', label: 'Ngoại thất Industrial Loft', modes: ['exterior', 'aerial'] },
  { value: 'tropical-resort-exterior', label: 'Ngoại thất Resort Nhiệt đới', modes: ['exterior', 'aerial'] },
  { value: 'mediterranean-exterior', label: 'Ngoại thất Địa Trung Hải', modes: ['exterior', 'aerial'] },
  { value: 'contemporary-dark-mood-exterior', label: 'Ngoại thất Đương đại (Tối)', modes: ['exterior', 'aerial'] },
  { value: 'rustic-farmhouse-exterior', label: 'Ngoại thất Nông trại (Mộc mạc)', modes: ['exterior', 'aerial'] },
];


export const MATERIALS: { value: Material; label: string }[] = [
  { value: 'concrete', label: 'Bê tông' },
  { value: 'wood', label: 'Gỗ' },
  { value: 'glass', label: 'Kính' },
  { value: 'steel', label: 'Thép' },
  { value: 'brick', label: 'Gạch' },
];

export const LIGHTING_CONDITIONS: { value: Lighting; label: string; description: string }[] = [
  { value: 'daylight', label: 'Ánh sáng ban ngày', description: 'Sáng, rõ ràng, bóng đổ sắc nét.' },
  { value: 'golden-hour', label: 'Giờ vàng', description: 'Ánh sáng ấm, mềm mại, bóng đổ dài.' },
  { value: 'blue-hour', label: 'Giờ xanh', description: 'Ánh sáng lạnh, khuếch tán, không khí yên tĩnh.' },
  { value: 'night', label: 'Ban đêm', description: 'Nguồn sáng nhân tạo, độ tương phản cao.' },
];

export const ASPECT_RATIOS: { value: AspectRatio; label: string }[] = [
  { value: '16:9', label: 'Ngang (16:9)' },
  { value: '1:1', label: 'Vuông (1:1)' },
  { value: '9:16', label: 'Dọc (9:16)' },
  { value: '4:3', label: 'Cổ điển (4:3)' },
];

export const RESOLUTIONS: { value: Resolution; label: string }[] = [
  { value: 'standard', label: 'Tiêu chuẩn (Standard)' },
  { value: 'hd', label: 'Chất lượng cao (HD)' },
  { value: '4k', label: 'Siêu nét (4K)' },
];

export const INTERIOR_MODIFICATIONS: ModificationOption[] = [
  {
    key: 'replace-chairs',
    label: 'Thay ghế',
    prompt: 'Replace the chairs in the room with modern, minimalist chairs that complement the existing decor.'
  },
  {
    key: 'replace-bed',
    label: 'Thay giường',
    prompt: 'Replace the bed with a large, comfortable bed with white linen and a wooden headboard.'
  },
  {
    key: 'replace-lighting',
    label: 'Thay đèn',
    prompt: 'Replace the current lighting fixtures with warm, ambient pendant lights.'
  },
  {
    key: 'replace-all-scandinavian',
    label: 'Đổi sang phong cách Scandinavian',
    prompt: 'Redesign the entire interior to a bright, minimalist Scandinavian style, using light wood, neutral colors, and simple furniture, while keeping the room layout.'
  }
];

export const EXTERIOR_CAMERA_ANGLES: ExteriorAngleOption[] = [
  {
    key: 'auto',
    label: 'Mặc định (Auto)',
    prompt: ''
  },
  {
    key: 'front-view',
    label: 'Trực diện (Front)',
    prompt: 'A full frontal architectural render of the house facade, centered composition, symmetrical balance, and accurate proportions. Keep the original building structure and layout identical to the reference image. Realistic lighting, soft shadows, and detailed textures on walls and windows. Ultra-photorealistic architectural render. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'left-3-4-view',
    label: 'Góc 3/4 Trái',
    prompt: 'A 3/4 left-angle exterior render showing both the front facade and left side of the building. Maintain structural accuracy, depth perspective, and realistic scale. Emphasize spatial depth, lighting transitions, and natural reflections. Photorealistic daylight rendering. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'right-3-4-view',
    label: 'Góc 3/4 Phải',
    prompt: 'A 3/4 right-angle exterior render capturing the front and right side of the house. Keep all architectural proportions identical to the reference structure. Highlight building depth, texture contrast, and volumetric lighting. Realistic environmental shadows and perspective precision. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'drone-aerial-view',
    label: 'Trên cao (Drone)',
    prompt: 'Aerial drone perspective looking down at the property, showing the entire house and surrounding landscape. Maintain correct building proportions and lot layout. Include environment details such as garden, driveway, and neighboring context. Realistic top lighting and natural atmospheric haze. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'low-angle-view',
    label: 'Góc thấp',
    prompt: 'Low-angle architectural render looking up toward the building to emphasize height and grandeur. Preserve the exact structure, proportions, and alignment. Strong vertical perspective lines, natural sky background, dramatic sunlight and shadow play. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'close-up-detail',
    label: 'Cận cảnh chi tiết',
    prompt: 'Close-up architectural shot focusing on the main entrance and facade materials. Keep all structural and textural details accurate. Emphasize texture realism of stone, wood, metal, or glass surfaces. Soft daylight with realistic reflections and shadow precision. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'framed-foliage',
    label: 'Khung tự nhiên',
    prompt: 'Exterior render shot framed through natural foliage such as trees or plants, partially obscuring the house. Keep architecture consistent in layout and proportion. Soft focus foreground leaves, crisp building details in background. Natural sunlight with cinematic depth of field. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'inside-out-view',
    label: 'Nhìn từ trong ra',
    prompt: 'Interior-to-exterior shot looking from inside the house toward the garden or gate. Maintain accurate alignment of openings, walls, and outdoor layout. Natural lighting transition between interior and exterior. Realistic reflections on glass and consistent perspective. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'night-view',
    label: 'Ban đêm',
    prompt: 'Nighttime exterior render of the house with artificial lighting highlights. Keep architectural geometry identical to the reference. Emphasize warm ambient lights, facade spotlights, and landscape illumination. Realistic night sky and reflections on glass surfaces. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  },
  {
    key: 'panoramic-wide-view',
    label: 'Toàn cảnh (Panorama)',
    prompt: 'Panoramic wide-angle exterior render capturing the full property and surrounding environment. Maintain correct scale, proportions, and layout continuity. Include sky, trees, driveway, and neighboring context. Realistic horizon lighting and consistent architectural perspective. Keep the same architectural structure, layout, and proportions as the uploaded reference. The camera angle may change, but geometry and composition must remain accurate. Ultra-realistic render, 8K quality, with consistent lighting and shadow fidelity.'
  }
];