import React from 'react';
import {
  ArrowRight,
  ChevronLeft,
  Package,
  MapPin,
  CreditCard,
  Bell,
  Heart,
  MessageCircle,
  Info,
  LayoutDashboard,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';

interface ProfileScreenProps {
  favoritesCount: number;
  onOpenOrders: () => void;
  onOpenAdmin: () => void;
  onNotify: (msg: string) => void;
  onBack: () => void;
}

const PortraitAvatar: React.FC<{ bg?: string }> = ({ bg = '#E4E4E7' }) => (
  <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="32" fill={bg} />
    <path
      d="M14 58C16 45 24 41 32 41C40 41 48 45 50 58"
      fill="#1F2937"
    />
    <circle cx="32" cy="26" r="10.5" fill="#E6B89C" />
    <path
      d="M21 24C21 16 26 12 32 12C38 12 43 16 43 24C41 20 37 19 32 19C27 19 23 20 21 24Z"
      fill="#18181B"
    />
    <path d="M27 31C29 33 35 33 37 31" stroke="#18181B" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  favoritesCount,
  onOpenOrders,
  onOpenAdmin,
  onNotify,
  onBack,
}) => {
  const menuItems = [
    { label: 'طلباتي', icon: <Package size={17} />, action: onOpenOrders },
    { label: 'عناويني', icon: <MapPin size={17} />, action: () => onNotify('العنوان المحفوظ: المكلا - حي السلام') },
    { label: 'طرق الدفع', icon: <CreditCard size={17} />, action: () => onNotify('شركات الصرافة المعتمدة: الكريمي، العمقي، البسيري') },
    { label: 'الإشعارات', icon: <Bell size={17} />, action: () => onNotify('لا توجد إشعارات جديدة حالياً') },
    { label: `المفضلة (${favoritesCount})`, icon: <Heart size={17} />, action: () => onNotify(`لديك ${favoritesCount} منتجات في المفضلة`) },
    { label: 'تواصل معنا', icon: <MessageCircle size={17} />, action: () => onNotify('خدمة عملاء الشماسي: 777123456') },
    { label: 'حول التطبيق', icon: <Info size={17} />, action: () => onNotify('تطبيق الشماسي للملابس والأدوات الرياضية - المكلا') },
    { label: 'لوحة إدارة المحل', icon: <LayoutDashboard size={17} />, action: onOpenAdmin },
  ];

  return (
    <>
      <div className="app-header">
        <div className="app-header-row">
          <button type="button" className="icon-btn transparent" onClick={onBack} aria-label="رجوع">
            <ArrowRight size={20} />
          </button>
          <span className="app-header-title">حسابي</span>
          <div style={{ width: '34px' }} />
        </div>
      </div>

      <div className="screen-body" style={{ paddingBottom: '16px' }}>
        <div
          style={{
            background: '#F9DF0B',
            padding: '10px 16px 34px',
            display: 'flex',
            justifyContent: 'center',
            borderBottomLeftRadius: '24px',
            borderBottomRightRadius: '24px',
          }}
        >
          <BrandLogo variant="card" size="md" />
        </div>

        <div style={{ padding: '0 13px', marginTop: '-24px' }}>
          <div
            className="card-white"
            style={{
              padding: '11px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px',
            }}
          >
            <div>
              <div style={{ fontSize: '16px', fontWeight: 900, color: '#141414' }}>
                مرحباً أحمد
              </div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: '#6E6E6E' }}>
                عميلنا العزيز
              </div>
            </div>
            <PortraitAvatar />
          </div>

          <div className="card-white" style={{ overflow: 'hidden', marginBottom: '12px' }}>
            {menuItems.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                style={{
                  width: '100%',
                  padding: '10px 13px',
                  border: 'none',
                  borderBottom: idx === menuItems.length - 1 ? 'none' : '1px solid #F0F0F0',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  color: '#141414',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: '#27272A', display: 'flex' }}>{item.icon}</span>
                  <span style={{ fontSize: '13px', fontWeight: 700 }}>{item.label}</span>
                </div>
                <ChevronLeft size={16} color="#9A9A9A" />
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-yellow"
            onClick={() => onNotify('تم تسجيل الخروج بنجاح (وضع المعاينة)')}
          >
            تسجيل الخروج
          </button>
        </div>
      </div>
    </>
  );
};
