import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

interface StatusBarProps {
  variant?: 'dark' | 'yellow';
}

export const StatusBar: React.FC<StatusBarProps> = ({ variant = 'dark' }) => {
  return (
    <div className={`status-bar ${variant}`}>
      <span>9:41</span>
      <div className="status-icons">
        <Signal size={13} strokeWidth={2.5} />
        <Wifi size={13} strokeWidth={2.5} />
        <BatteryFull size={15} strokeWidth={2.3} />
      </div>
    </div>
  );
};
