import React, { useRef, useEffect } from 'react';

interface KnobProps {
  label: string;
  name: string; // To identify the knob
  value: number; // 0-100
  onChange: (name: string, value: number) => void;
  size?: 'normal' | 'large';
}

const MIN_ROTATION = -135;
const MAX_ROTATION = 135;

const KnobComponent = ({ label, name, value, onChange, size = 'normal' }: KnobProps) => {
  const knobRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);
  const isDragging = useRef(false);

  const valueToRotation = (val: number) => {
    const percentage = val / 100;
    return MIN_ROTATION + percentage * (MAX_ROTATION - MIN_ROTATION);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDragging.current = true;
    lastY.current = e.clientY;
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    const deltaY = lastY.current - e.clientY; // Inverted: drag up to increase
    lastY.current = e.clientY;
    const newValue = Math.max(0, Math.min(100, value + deltaY * 0.5));
    onChange(name, newValue);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  };

  useEffect(() => {
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const sizeClasses = size === 'large'
    ? { knob: '!w-24 !h-24', inner: '!w-20 !h-20' }
    : { knob: '', inner: '' };

  const rotation = valueToRotation(value);

  return (
    <div className="flex flex-col items-center space-y-2">
      <label className="knob-label">{label}</label>
      <div
        ref={knobRef}
        className={`knob ${sizeClasses.knob}`}
        onMouseDown={handleMouseDown}
      >
        <div className={`knob-inner ${sizeClasses.inner}`}>
          <div
            className="knob-indicator"
            style={{ transform: `rotate(${rotation}deg)` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export const Knob = React.memo(KnobComponent);
