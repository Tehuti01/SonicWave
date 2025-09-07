import React, { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { LedButton } from './LedButton';

interface WaveformProps {
  audioUrl: string;
}

export function Waveform({ audioUrl }: WaveformProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const waveSurferRef = useRef<WaveSurfer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: 'rgba(107, 114, 128, 0.5)', // gray-500
      progressColor: 'rgba(59, 130, 246, 1)', // blue-500
      barWidth: 3,
      barGap: 2,
      barRadius: 2,
      height: 150,
      url: audioUrl,
    });

    waveSurferRef.current = ws;

    ws.on('play', () => setIsPlaying(true));
    ws.on('pause', () => setIsPlaying(false));
    ws.on('ready', () => setIsReady(true));

    return () => {
      ws.destroy();
    };
  }, [audioUrl]);

  const handlePlayPause = () => {
    waveSurferRef.current?.playPause();
  };

  return (
    <div className="w-full">
      <div ref={containerRef} className="w-full h-[150px]" />
      <div className="mt-4 flex justify-center">
        <LedButton onClick={handlePlayPause} disabled={!isReady} className="px-6 py-2 text-2xl">
          {isPlaying ? '⏸' : '▶'}
        </LedButton>
      </div>
    </div>
  );
}
