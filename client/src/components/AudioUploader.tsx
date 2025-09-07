import React, { useRef, useState } from 'react';
import { GlassPanel } from './GlassPanel';

interface AudioUploaderProps {
  onFileUpload: (url: string, file: File) => void;
}

export function AudioUploader({ onFileUpload }: AudioUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File | undefined | null) => {
    if (file) {
      const url = URL.createObjectURL(file);
      onFileUpload(url, file);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  return (
    <GlassPanel
      className={`p-8 border-dashed border-2 transition-colors cursor-pointer ${isDragging ? 'border-blue-500/80' : 'border-gray-400/50'}`}
      onClick={handleClick}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="text-center">
        {/* Placeholder for an icon */}
        <p className="mt-4 text-lg font-semibold">
          Drag & drop your audio file here
        </p>
        <p className="text-sm text-gray-400">
          or click to browse
        </p>
      </div>
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="audio/*"
      />
    </GlassPanel>
  );
}
