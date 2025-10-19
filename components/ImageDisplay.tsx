import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
// FIX: Import types and constants needed for the new functionality.
import { ModificationPromptKey, RenderMode } from '../types';
import { INTERIOR_MODIFICATIONS } from '../constants';

// FIX: Update component props to align with usage in App.tsx.
interface ImageDisplayProps {
  isLoading: boolean;
  generatedImageUrl: string | null;
  error: string | null;
  onSaveToGallery: () => void;
  onInteriorModification: (promptKey: ModificationPromptKey) => void;
  currentRenderMode: RenderMode;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({
  isLoading,
  generatedImageUrl,
  error,
  onSaveToGallery,
  onInteriorModification,
  currentRenderMode,
}) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center h-full">
          <svg className="animate-spin h-12 w-12 text-cyan-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <h3 className="text-xl font-semibold text-white">Đang tạo kiệt tác...</h3>
          <p className="text-slate-400 mt-2">AI đang render hình ảnh kiến trúc của bạn. Quá trình này có thể mất một chút thời gian.</p>
        </div>
      );
    }

    if (error) {
        return (
             <div className="flex flex-col items-center justify-center text-center h-full p-8">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                <h3 className="text-xl font-semibold text-red-400">Đã xảy ra lỗi</h3>
                <p className="text-slate-400 mt-2 bg-slate-900 p-3 rounded-md">{error}</p>
             </div>
        )
    }

    if (generatedImageUrl) {
      // FIX: Reworked the component's output to include interior modification buttons.
      return (
        <div className="w-full h-full flex flex-col justify-between">
          <div className="flex-grow relative rounded-lg overflow-hidden flex items-center justify-center min-h-0">
            <img src={generatedImageUrl} alt="Generated architecture render" className="max-w-full max-h-full object-contain" />
          </div>
          
          <div>
            {currentRenderMode === 'interior' && !isLoading && (
              <div className="flex flex-wrap justify-center items-center gap-2 my-4">
                <p className="w-full text-center text-sm text-slate-400 mb-1">Thử sửa đổi nhanh:</p>
                {INTERIOR_MODIFICATIONS.map(mod => (
                    <button
                        key={mod.key}
                        onClick={() => onInteriorModification(mod.key)}
                        disabled={isLoading}
                        className="bg-slate-600 hover:bg-slate-500 text-white text-xs font-bold py-1.5 px-3 rounded-full transition-colors disabled:bg-slate-700 disabled:cursor-not-allowed"
                    >
                        {mod.label}
                    </button>
                ))}
              </div>
            )}
            
            <div className="flex justify-center gap-4 mt-2">
              <button
                onClick={onSaveToGallery}
                className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Lưu vào Thư viện
              </button>
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="flex flex-col items-center justify-center text-center h-full text-slate-500">
        <SparklesIcon className="w-16 h-16 mb-4" />
        <h3 className="text-2xl font-semibold text-slate-300">Kết Quả Render</h3>
        <p className="mt-2 max-w-md">Sau khi tải lên ảnh và chọn tùy chọn, hãy nhấn "Tạo Render" và kết quả của bạn sẽ xuất hiện ở đây.</p>
      </div>
    );
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl shadow-lg w-full h-full p-4">
      {renderContent()}
    </div>
  );
};