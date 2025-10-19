import React, { useEffect } from 'react';
import { RenderOptions, RenderMode, Style, Material, Lighting, AspectRatio, Resolution, GenerationMode, ExteriorAngleKey } from '../types';
import { RENDER_MODES, STYLES, MATERIALS, LIGHTING_CONDITIONS, ASPECT_RATIOS, RESOLUTIONS, EXTERIOR_CAMERA_ANGLES } from '../constants';
import { UploadIcon } from './icons/UploadIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { XIcon } from './icons/XIcon';

interface ControlPanelProps {
  onImageUpload: (file: File) => void;
  onRemoveImage: () => void;
  renderOptions: RenderOptions;
  setRenderOptions: React.Dispatch<React.SetStateAction<RenderOptions>>;
  onGenerate: () => void;
  isLoading: boolean;
  rawImageUrl: string | null;
  error: string | null;
}

const ChevronUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
  </svg>
);

const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

const LightingSelector: React.FC<{
  value: Lighting;
  onChange: (value: Lighting) => void;
}> = ({ value, onChange }) => {
  const options = LIGHTING_CONDITIONS;
  const selectedIndex = options.findIndex(opt => opt.value === value);

  const handleNavigate = (direction: 'up' | 'down') => {
    let newIndex;
    if (direction === 'up') {
      newIndex = (selectedIndex - 1 + options.length) % options.length;
    } else {
      newIndex = (selectedIndex + 1) % options.length;
    }
    onChange(options[newIndex].value);
  };

  const itemHeight = 88; // Corresponds to h-22 in Tailwind CSS

  return (
    <div className="flex items-center gap-3">
      <div className="flex-grow bg-slate-700 border border-slate-600 rounded-lg overflow-hidden relative" style={{ height: `${itemHeight}px` }}>
        <div 
          className="absolute top-0 left-0 w-full transition-transform duration-300 ease-in-out" 
          style={{ transform: `translateY(-${selectedIndex * itemHeight}px)` }}
        >
          {options.map((option) => (
            <div key={option.value} className="flex flex-col justify-center px-4 w-full" style={{ height: `${itemHeight}px` }}>
              <div className="font-semibold text-white">{option.label}</div>
              <div className="text-sm text-slate-400 mt-1">{option.description}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col gap-2">
        <button 
          onClick={() => handleNavigate('up')} 
          className="bg-slate-700 hover:bg-slate-600 p-3 rounded-md border border-slate-600 transition-colors"
          aria-label="Previous lighting option"
        >
          <ChevronUpIcon className="w-5 h-5 text-white" />
        </button>
        <button 
          onClick={() => handleNavigate('down')} 
          className="bg-slate-700 hover:bg-slate-600 p-3 rounded-md border border-slate-600 transition-colors"
          aria-label="Next lighting option"
        >
          <ChevronDownIcon className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
};

export const ControlPanel: React.FC<ControlPanelProps> = ({
  onImageUpload,
  onRemoveImage,
  renderOptions,
  setRenderOptions,
  onGenerate,
  isLoading,
  rawImageUrl,
  error,
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleRemoveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onRemoveImage();
  };

  const updateOption = <K extends keyof RenderOptions,>(key: K, value: RenderOptions[K]) => {
    setRenderOptions(prev => ({ ...prev, [key]: value }));
  };
  
  const filteredStyles = STYLES.filter(style => style.modes.includes(renderOptions.mode));

  useEffect(() => {
    const isCurrentStyleValid = filteredStyles.some(style => style.value === renderOptions.style);
    if (!isCurrentStyleValid && filteredStyles.length > 0) {
      updateOption('style', filteredStyles[0].value);
    }
  }, [renderOptions.mode, filteredStyles, renderOptions.style]);


  const isCustomMode = renderOptions.generationMode === 'custom';
  const isMultiAngleMode = renderOptions.mode === 'multi-angle-view';
  const isExteriorMode = renderOptions.mode === 'exterior';
  
  let sectionCounter = 2;

  return (
    <div className="space-y-6 flex flex-col h-full">
      {/* Image Upload */}
      <div>
        <label className="text-lg font-semibold text-cyan-400">1. Tải Lên Hình Ảnh Gốc</label>
        <p className="text-sm text-slate-400 mb-2">Tải lên phác thảo, mô hình 3D, hoặc ảnh chụp cơ bản.</p>
        <div className="relative group">
          <label
            htmlFor="file-upload"
            className="mt-2 flex justify-center w-full h-32 px-6 pt-5 pb-6 border-2 border-slate-600 border-dashed rounded-md cursor-pointer hover:border-cyan-500 transition-colors"
          >
            {rawImageUrl ? (
                <img src={rawImageUrl} alt="Preview" className="h-full object-contain" />
            ) : (
              <div className="space-y-1 text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-slate-500" />
                <div className="flex text-sm text-slate-400">
                  <span>Chọn một file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*"/>
                </div>
                <p className="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
              </div>
            )}
          </label>
          {rawImageUrl && (
             <button
                onClick={handleRemoveClick}
                className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 hover:bg-red-500 transition-all z-10"
                aria-label="Remove image"
            >
                <XIcon className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

       {/* Tab switcher */}
      <div className="flex bg-slate-700 rounded-lg p-1">
          <button
              onClick={() => updateOption('generationMode', 'preset')}
              className={`w-1/2 p-2 rounded-md text-sm font-semibold transition-colors ${!isCustomMode ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-600'}`}
          >
              Tùy Chọn Mặc Định
          </button>
          <button
              onClick={() => updateOption('generationMode', 'custom')}
              className={`w-1/2 p-2 rounded-md text-sm font-semibold transition-colors ${isCustomMode ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-600'}`}
          >
              Tùy Chỉnh (Prompt)
          </button>
      </div>

      {isCustomMode ? (
        // Custom Prompt View
        <>
            <OptionSection title={`${sectionCounter++}. Nhập Mô Tả Chi Tiết`}>
                <textarea
                    value={renderOptions.customPrompt}
                    onChange={(e) => updateOption('customPrompt', e.target.value)}
                    rows={10}
                    className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                    placeholder="Ví dụ: A tropical modern house exterior, a-frame roof, wooden louver sun shade, surrounded by lush jungle, photorealistic render, 8k, cinematic lighting."
                />
            </OptionSection>
             <OptionSection title={`${sectionCounter++}. Tỷ Lệ Khung Hình`}>
                <CustomSelect<AspectRatio>
                  value={renderOptions.aspectRatio}
                  onChange={(val) => updateOption('aspectRatio', val)}
                  options={ASPECT_RATIOS}
                />
              </OptionSection>
               <OptionSection title={`${sectionCounter++}. Độ Phân Giải`}>
                <CustomSelect<Resolution>
                  value={renderOptions.resolution}
                  onChange={(val) => updateOption('resolution', val)}
                  options={RESOLUTIONS}
                />
              </OptionSection>
        </>
      ) : (
        // Preset Options View
        <>
          <OptionSection title={`${sectionCounter++}. Chế Độ Render & Không Gian`}>
            <CustomSelect<RenderMode>
              value={renderOptions.mode}
              onChange={(val) => updateOption('mode', val)}
              options={RENDER_MODES}
            />
          </OptionSection>
          
          {isExteriorMode && (
            <OptionSection title={`${sectionCounter++}. Góc Máy (Camera Angle)`}>
              <CustomSelect<ExteriorAngleKey>
                value={renderOptions.exteriorAngle}
                onChange={(val) => updateOption('exteriorAngle', val)}
                options={EXTERIOR_CAMERA_ANGLES.map(a => ({ value: a.key, label: a.label }))}
              />
            </OptionSection>
          )}

          {!isMultiAngleMode && (
            <>
              <OptionSection title={`${sectionCounter++}. Phong Cách & Vật Liệu`}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Phong cách</label>
                    <CustomSelect<Style>
                      value={renderOptions.style}
                      onChange={(val) => updateOption('style', val)}
                      options={filteredStyles}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Vật liệu chi phối</label>
                    <CustomSelect<Material>
                      value={renderOptions.material}
                      onChange={(val) => updateOption('material', val)}
                      options={MATERIALS}
                    />
                  </div>
                </div>
              </OptionSection>
            </>
          )}
          
          <OptionSection title={`${sectionCounter++}. Tỷ Lệ Khung Hình`}>
            <CustomSelect<AspectRatio>
              value={renderOptions.aspectRatio}
              onChange={(val) => updateOption('aspectRatio', val)}
              options={ASPECT_RATIOS}
            />
          </OptionSection>

           <OptionSection title={`${sectionCounter++}. Độ Phân Giải`}>
            <CustomSelect<Resolution>
              value={renderOptions.resolution}
              onChange={(val) => updateOption('resolution', val)}
              options={RESOLUTIONS}
            />
          </OptionSection>

          {!isMultiAngleMode && (
              <OptionSection title={`${sectionCounter++}. Ánh Sáng & Thời Tiết`}>
                <LightingSelector
                  value={renderOptions.lighting}
                  onChange={(val) => updateOption('lighting', val)}
                />
              </OptionSection>
          )}
        </>
      )}

      <div className="flex-grow"></div>

      {/* Action Button */}
      <div className="pt-4">
        {error && <p className="text-red-400 text-center text-sm mb-2">{error}</p>}
        <button
          onClick={onGenerate}
          disabled={isLoading || !rawImageUrl}
          className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Đang Render...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              Tạo Render
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const OptionSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <label className="text-lg font-semibold text-cyan-400">{title}</label>
        <div className="mt-2">{children}</div>
    </div>
);

const CustomSelect = <T extends string,>({ value, onChange, options }: { value: T, onChange: (value: T) => void, options: { value: T, label: string }[] }) => (
    <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
    >
        {options.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
        ))}
    </select>
);
