import React from 'react';

interface SwitchProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

const SwitchComponent = ({ label, checked = false, onChange }: SwitchProps) => {
  return (
    <div className="switch-container">
      <label className={`switch-label ${checked ? 'active' : ''}`}>
        {label}
      </label>
      <input
        type="checkbox"
        className="switch"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
    </div>
  );
};

export const Switch = React.memo(SwitchComponent);
