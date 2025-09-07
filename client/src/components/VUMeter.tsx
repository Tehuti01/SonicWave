import React from 'react';

interface VUMeterProps {
  label: string;
  level: number; // 0 to 100
}

const VUMeterComponent = ({ label, level }: VUMeterProps) => {
  const safeLevel = Math.max(0, Math.min(100, level));

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="vu-meter-container flex flex-col-reverse items-center">
        <div
          className="vu-meter-bar"
          style={{ height: `${safeLevel}%` }}
        ></div>
      </div>
      <span className="text-xs text-gray-400">{label}</span>
    </div>
  );
};

export const VUMeter = React.memo(VUMeterComponent);
