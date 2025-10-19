import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { ImageDisplay } from './components/ImageDisplay';
import { Gallery } from './components/Gallery';
import { RenderOptions, ModificationPromptKey } from './types';
import { generateRender, modifyArchitecturalRender } from './services/geminiService';
import { RENDER_MODES, STYLES, MATERIALS, LIGHTING_CONDITIONS, ASPECT_RATIOS, RESOLUTIONS, INTERIOR_MODIFICATIONS } from './constants';

const App: React.FC = () => {
  const [rawImageFile, setRawImageFile] = useState<File | null>(null);
  const [rawImageUrl, setRawImageUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [savedImages, setSavedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [renderOptions, setRenderOptions] = useState<RenderOptions>({
    mode: RENDER_MODES[0].value,
    style: STYLES[0].value,
    material: MATERIALS[0].value,
    lighting: LIGHTING_CONDITIONS[0].value,
    aspectRatio: ASPECT_RATIOS[0].value,
    resolution: RESOLUTIONS[0].value,
    generationMode: 'preset',
    customPrompt: '',
    exteriorAngle: 'auto',
  });

  const handleImageUpload = useCallback((file: File) => {
    setRawImageFile(file);
    const url = URL.createObjectURL(file);
    setRawImageUrl(url);
    // When a new image is uploaded, clear previous results
    setGeneratedImageUrl(null);
    setError(null);
  }, []);

  const handleRemoveImage = useCallback(() => {
    if (rawImageUrl) {
      URL.revokeObjectURL(rawImageUrl);
    }
    setRawImageFile(null);
    setRawImageUrl(null);
    setGeneratedImageUrl(null);
    setError(null);
  }, [rawImageUrl]);

  const handleGenerate = async () => {
    if (!rawImageFile) {
      setError("Vui lòng tải lên một hình ảnh trước.");
      return;
    }
    if (renderOptions.generationMode === 'custom' && !renderOptions.customPrompt.trim()) {
      setError("Vui lòng nhập mô tả tùy chỉnh.");
      return;
    }

    setIsLoading(true);
    setGeneratedImageUrl(null);
    setError(null);

    try {
      const generatedImageData = await generateRender(rawImageFile, renderOptions);
      setGeneratedImageUrl(`data:image/png;base64,${generatedImageData}`);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Đã xảy ra lỗi không xác định.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleInteriorModification = async (promptKey: ModificationPromptKey) => {
    if (!generatedImageUrl) {
        setError("Không có hình ảnh được tạo để sửa đổi.");
        return;
    }

    setIsLoading(true);
    setError(null);
    
    const modification = INTERIOR_MODIFICATIONS.find(mod => mod.key === promptKey);
    if (!modification) {
        setError("Không tìm thấy tùy chọn sửa đổi đã chọn.");
        setIsLoading(false);
        return;
    }
    
    try {
        // Convert the current generated image (base64) back to a File-like object
        const response = await fetch(generatedImageUrl);
        const blob = await response.blob();
        const currentImageFile = new File([blob], "current_render.png", { type: "image/png" });

        const modifiedImageData = await modifyArchitecturalRender(currentImageFile, modification.prompt);
        setGeneratedImageUrl(`data:image/png;base64,${modifiedImageData}`);
    } catch (e) {
        if (e instanceof Error) {
            setError(e.message);
        } else {
            setError("Đã xảy ra lỗi không xác định trong quá trình sửa đổi.");
        }
    } finally {
        setIsLoading(false);
    }
  };

  const handleSaveToGallery = useCallback(() => {
    if (generatedImageUrl && !savedImages.includes(generatedImageUrl)) {
      setSavedImages(prev => [generatedImageUrl, ...prev]);
    }
  }, [generatedImageUrl, savedImages]);

  const handleRemoveFromGallery = useCallback((imageUrlToRemove: string) => {
    setSavedImages(prev => prev.filter(img => img !== imageUrlToRemove));
  }, []);


  return (
    <div className="bg-slate-900 text-slate-200 min-h-screen font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel */}
          <div className="lg:col-span-4 xl:col-span-3">
             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl shadow-lg p-6 sticky top-24">
                <ControlPanel
                  onImageUpload={handleImageUpload}
                  onRemoveImage={handleRemoveImage}
                  renderOptions={renderOptions}
                  setRenderOptions={setRenderOptions}
                  onGenerate={handleGenerate}
                  isLoading={isLoading}
                  rawImageUrl={rawImageUrl}
                  error={error}
                />
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-8">
            <div className="aspect-video">
              <ImageDisplay
                isLoading={isLoading}
                generatedImageUrl={generatedImageUrl}
                error={!generatedImageUrl ? error : null} // Only show error here if there's no image
                onSaveToGallery={handleSaveToGallery}
                onInteriorModification={handleInteriorModification}
                currentRenderMode={renderOptions.mode}
              />
            </div>
            
            <Gallery images={savedImages} onRemoveImage={handleRemoveFromGallery} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
