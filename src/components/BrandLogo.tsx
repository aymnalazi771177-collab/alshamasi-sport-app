import React from 'react';

interface BrandLogoProps {
  variant?: 'splash' | 'header' | 'card';
  size?: 'sm' | 'md' | 'lg';
}

const LOGO_SRC = '/alshamasi-logo.jpg';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  size = 'md',
}) => {
  if (variant === 'splash') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <img
          src={LOGO_SRC}
          alt="شعار مركز الشماسي للرياضة"
          style={{ width: 220, maxWidth: '68vw', aspectRatio: '1 / 1', objectFit: 'contain', borderRadius: '50%' }}
        />
        <div style={{ color: '#111111', fontWeight: 900, fontSize: 18, textAlign: 'center' }}>
          مركز الشماسي للرياضة
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    const px = size === 'sm' ? 46 : size === 'lg' ? 76 : 64;
    return (
      <img
        src={LOGO_SRC}
        alt="شعار الشماسي"
        style={{ width: px, height: px, objectFit: 'cover', borderRadius: '50%', border: '1px solid #111' }}
      />
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <img
        src={LOGO_SRC}
        alt="شعار مركز الشماسي للرياضة"
        style={{ width: 42, height: 42, objectFit: 'cover', borderRadius: '50%', border: '1px solid #111' }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, lineHeight: 1.3 }}>
        <div style={{ fontSize: 17, lineHeight: 1.25, fontWeight: 900, color: '#F0E900', letterSpacing: '0.1px' }}>الشماسي</div>
        <div style={{ fontSize: 9.5, lineHeight: 1.35, fontWeight: 700, color: '#F4F4F5' }}>مركز الشماسي للرياضة</div>
      </div>
    </div>
  );
};
