import React, { useState, useEffect, useCallback } from 'react';
import { Knob } from '../components/Knob';
import { VUMeter } from '../components/VUMeter';
import { AudioUploader } from '../components/AudioUploader';
import { Waveform } from '../components/Waveform';
import { OrbDisplay } from '../components/OrbDisplay';

// Main Dashboard Component
export function Dashboard() {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const [knobValues, setKnobValues] = useState({
    punch: 16, sizzle: 66, boost: 5, width: 50,
    body: 33, clip: 24, heat: 70, output: 83,
  });
  const [switchValues, setSwitchValues] = useState({ grit: true, hp: false });
  const [vuLevels, setVuLevels] = useState({ in: 40, out: 65 });

  const handleFileUpload = (url: string, file: File) => {
    setAudioFile(file);
    setAudioUrl(url);
  };

  const handleKnobChange = useCallback((name: keyof typeof knobValues, value: number) => {
    setKnobValues(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleGritChange = useCallback((value: boolean) => {
    setSwitchValues(prev => ({...prev, grit: value}));
  }, []);

  const handleHpChange = useCallback((value: boolean) => {
    setSwitchValues(prev => ({...prev, hp: value}));
  }, []);

  useEffect(() => {
    if (!audioFile) return;
    const interval = setInterval(() => {
      setVuLevels({ in: 30 + Math.random() * 30, out: 60 + Math.random() * 20 });
    }, 200);
    return () => clearInterval(interval);
  }, [audioFile]);

  if (!audioFile) {
    return (
      <div className="flex justify-center items-center min-h-screen p-4">
        <div className="w-full max-w-2xl">
          <AudioUploader onFileUpload={handleFileUpload} />
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen p-4">
      <div className="console-container">
        <div className="text-center mb-6">
          <h1 className="header text-2xl font-bold">SYNAPTIC NEXUS MAIN CONSOLE</h1>
          <p className="text-xs text-gray-400 tracking-widest">AUDIO PROCESSOR</p>
        </div>
        <div className="flex justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <VUMeter label="IN" level={vuLevels.in} />
            <div className="grid grid-cols-2 gap-x-6 gap-y-8">
              <Knob label="PUNCH" name="punch" value={knobValues.punch} onChange={handleKnobChange} />
              <Knob label="SIZZLE" name="sizzle" value={knobValues.sizzle} onChange={handleKnobChange} />
              <Knob label="BOOST" name="boost" value={knobValues.boost} onChange={handleKnobChange} />
              <Knob label="WIDTH" name="width" value={knobValues.width} onChange={handleKnobChange} />
            </div>
          </div>
          <OrbDisplay
            gritChecked={switchValues.grit}
            hpChecked={switchValues.hp}
            onGritChange={handleGritChange}
            onHpChange={handleHpChange}
          />
          <div className="flex items-center gap-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8">
              <Knob label="BODY" name="body" value={knobValues.body} onChange={handleKnobChange} />
              <Knob label="CLIP" name="clip" value={knobValues.clip} onChange={handleKnobChange} />
              <Knob label="HEAT" name="heat" value={knobValues.heat} onChange={handleKnobChange} />
              <Knob label="OUTPUT" name="output" value={knobValues.output} onChange={handleKnobChange} />
            </div>
            <VUMeter label="OUT" level={vuLevels.out} />
          </div>
        </div>
        <div className="mt-6">
          {audioUrl && (
            <div className="spectrum-weaver">
              <Waveform audioUrl={audioUrl} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
