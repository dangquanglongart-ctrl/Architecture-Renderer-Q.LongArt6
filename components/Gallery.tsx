import React from 'react';
import { XIcon } from './icons/XIcon';

interface GalleryProps {
  images: string[];
  onRemoveImage: (imageUrl: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ images, onRemoveImage }) => {
  return (
    <div className="bg-slate-800 rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-cyan-400 mb-4">Thư Viện Đã Lưu</h2>
      {images.length === 0 ? (
        <div className="text-center text-slate-500 py-8">
          <p>Chưa có ảnh nào được lưu.</p>
          <p className="text-sm">Sau khi tạo render, hãy nhấn "Lưu" để thêm vào đây.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {images.map((imgSrc, index) => (
            <div key={index} className="aspect-square bg-slate-700 rounded-lg overflow-hidden group relative">
              <img src={imgSrc} alt={`Saved render ${index + 1}`} className="w-full h-full object-cover" />
              <a 
                href={imgSrc} 
                download={`ai-render-${index + 1}.png`}
                className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Download image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onRemoveImage(imgSrc);
                }}
                className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 hover:bg-red-500 transition-all z-20"
                aria-label="Remove from gallery"
              >
                <XIcon className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};