import React from 'react';
import { Home, ShoppingCart, LayoutGrid, User } from 'lucide-react';
import { ScreenId } from '../data/mockData';

interface BottomNavProps {
  activeScreen: ScreenId;
  cartCount: number;
  onNavigate: (screen: ScreenId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeScreen,
  cartCount,
  onNavigate,
}) => {
  const items: {
    id: ScreenId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'home', label: 'الرئيسية', icon: <Home size={20} strokeWidth={2.2} /> },
    {
      id: 'cart',
      label: 'السلة',
      icon: <ShoppingCart size={20} strokeWidth={2.2} />,
      badge: cartCount > 0 ? cartCount : undefined,
    },
    {
      id: 'categories',
      label: 'الأقسام',
      icon: <LayoutGrid size={20} strokeWidth={2.2} />,
    },
    { id: 'profile', label: 'حسابي', icon: <User size={20} strokeWidth={2.2} /> },
  ];

  return (
    <nav className="bottom-nav" aria-label="التنقل السفلي">
      {items.map((item) => {
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.badge !== undefined && (
              <span className="bottom-nav-badge">{item.badge}</span>
            )}
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
