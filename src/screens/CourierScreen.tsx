import React, { useState } from 'react';
import { ArrowRight, ShoppingCart, Phone, Star, Plus } from 'lucide-react';

interface CourierScreenProps {
  onOpenCart: () => void;
  onNotify: (msg: string) => void;
  onBack: () => void;
}

export const CourierScreen: React.FC<CourierScreenProps> = ({
  onOpenCart,
  onNotify,
  onBack,
}) => {
  const [etaMinutes, setEtaMinutes] = useState(5);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="app-header">
        <div className="app-header-row">
          <button type="button" className="icon-btn transparent" onClick={onBack} aria-label="رجوع">
            <ArrowRight size={20} />
          </button>
          <span className="app-header-title">خدمة التوصيل</span>
          <button type="button" className="icon-btn transparent" onClick={onOpenCart} aria-label="السلة">
            <ShoppingCart size={19} />
          </button>
        </div>
      </div>

      {/* Map Canvas Area matching Screen 10 */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          background: '#EBE7DC',
          overflow: 'hidden',
        }}
      >
        <svg
          viewBox="0 0 390 360"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <rect width="390" height="360" fill="#ECE9DF" />
          <path d="M0 300 Q180 272 390 322 L390 360 L0 360 Z" fill="#C7DFEB" />
          <rect x="22" y="24" width="88" height="58" rx="8" fill="#E0DDD1" />
          <rect x="130" y="20" width="112" height="64" rx="8" fill="#E0DDD1" />
          <rect x="262" y="28" width="102" height="72" rx="8" fill="#E0DDD1" />
          <rect x="35" y="108" width="110" height="74" rx="8" fill="#E0DDD1" />
          <rect x="165" y="112" width="96" height="80" rx="8" fill="#E0DDD1" />
          <rect x="280" y="122" width="88" height="78" rx="8" fill="#E0DDD1" />

          <path d="M0 95 H390 M0 205 H390 M122 0 V285 M256 0 V290" stroke="#FFFFFF" strokeWidth="11" />
          <path d="M0 95 H390 M0 205 H390 M122 0 V285 M256 0 V290" stroke="#D6D3C9" strokeWidth="1.5" />

          {/* Route Line */}
          <path
            d="M84 195 C130 165, 148 116, 204 114 C248 112, 260 80, 286 76"
            stroke="#111111"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Top-right Yellow Pin */}
          <g transform="translate(286, 76)">
            <path
              d="M0 -24 C-10 -24 -16 -16 -16 -7 C-16 4 0 18 0 18 C0 18 16 4 16 -7 C16 -16 10 -24 0 -24 Z"
              fill="#F9DF0B"
              stroke="#111111"
              strokeWidth="2"
            />
            <circle cx="0" cy="-8" r="4.5" fill="#111111" />
          </g>

          {/* Courier Yellow Pin */}
          <g transform="translate(84, 195)">
            <path
              d="M0 -24 C-10 -24 -16 -16 -16 -7 C-16 4 0 18 0 18 C0 18 16 4 16 -7 C16 -16 10 -24 0 -24 Z"
              fill="#F9DF0B"
              stroke="#111111"
              strokeWidth="2"
            />
            <circle cx="0" cy="-8" r="4.5" fill="#111111" />
          </g>
        </svg>

        <button
          type="button"
          onClick={() => onNotify('المندوب حالياً في شارع الستين - المكلا')}
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            border: 'none',
            background: '#111111',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.28)',
          }}
          aria-label="تحديد الموقع"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Bottom Courier Info Sheet */}
      <div
        style={{
          background: '#FFFFFF',
          borderTopLeftRadius: '22px',
          borderTopRightRadius: '22px',
          padding: '15px 14px 17px',
          boxShadow: '0 -8px 24px rgba(0,0,0,0.1)',
          zIndex: 5,
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: 900, marginBottom: '10px' }}>
          تواصل مع المندوب
        </div>

        <div
          style={{
            background: '#F7F7F7',
            borderRadius: '12px',
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <span style={{ fontSize: '14px', fontWeight: 800, direction: 'ltr' }}>
            777123456
          </span>
          <button
            type="button"
            onClick={() => onNotify('جاري الاتصال بالمندوب 777123456 ...')}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              border: 'none',
              background: '#111111',
              color: '#F9DF0B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            aria-label="اتصال"
          >
            <Phone size={16} />
          </button>
        </div>

        <div
          style={{
            border: '1px solid #EAEAEA',
            borderRadius: '12px',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <svg width="40" height="40" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="32" fill="#FFF7B2" />
              <path d="M14 58C16 45 24 41 32 41C40 41 48 45 50 58" fill="#111111" />
              <circle cx="32" cy="26" r="10" fill="#E6B89C" />
              <path
                d="M21 24C21 16 26 12 32 12C38 12 43 16 43 24C41 20 37 19 32 19C27 19 23 20 21 24Z"
                fill="#18181B"
              />
            </svg>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 800 }}>موقع المندوب</div>
              <div style={{ fontSize: '11.5px', color: '#6E6E6E', fontWeight: 600 }}>
                {etaMinutes > 0 ? `على بعد ${etaMinutes} دقائق` : 'المندوب وصل عند بابك!'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Star size={14} color="#F9DF0B" fill="#F9DF0B" />
            <span style={{ fontSize: '12.5px', fontWeight: 800 }}>4.8</span>
          </div>
        </div>

        <button
          type="button"
          className="btn-yellow"
          onClick={() => {
            setEtaMinutes((prev) => (prev > 1 ? prev - 1 : 0));
            onNotify('تم تحديث موقع المندوب المباشر');
          }}
        >
          تتبع الموقع مباشرة
        </button>
      </div>
    </div>
  );
};
