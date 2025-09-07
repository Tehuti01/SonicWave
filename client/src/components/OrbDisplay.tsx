import React from 'react';
import { Switch } from './Switch';

interface OrbDisplayProps {
  gritChecked: boolean;
  hpChecked: boolean;
  onGritChange: (checked: boolean) => void;
  onHpChange: (checked: boolean) => void;
}

export const OrbDisplay = React.memo(({ gritChecked, hpChecked, onGritChange, onHpChange }: OrbDisplayProps) => {
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="orb-container !w-[200px] !h-[200px]">
        <div className="orb !w-[180px] !h-[180px]"></div>
      </div>
      <div className="flex space-x-6">
        <Switch
          label="GRIT"
          checked={gritChecked}
          onChange={onGritChange}
        />
        <Switch
          label="HP"
          checked={hpChecked}
          onChange={onHpChange}
        />
      </div>
    </div>
  );
});
