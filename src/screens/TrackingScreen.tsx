import React from 'react';
import { ArrowRight, MoreVertical, Check, Navigation } from 'lucide-react';
import { CartItem, PRODUCTS, formatYER } from '../data/mockData';
import { ProductIllustration } from '../components/ProductIllustration';

interface TrackingScreenProps {
  orderNumber: string;
  orderDate: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
  zoneName: string;
  onTrackCourier: () => void;
  onBack: () => void;
}

export const TrackingScreen: React.FC<TrackingScreenProps> = ({
  orderNumber,
  orderDate,
  items,
  total,
  paymentMethod,
  zoneName,
  onTrackCourier,
  onBack,
}) => {
  const steps = [
    { label: 'تم استلام الطلب', time: '10:30 ص', state: 'done' as const },
    { label: 'قيد التجهيز', time: '11:15 ص', state: 'done' as const },
    { label: 'خرج للتوصيل', time: '2:00 م', state: 'active' as const },
    { label: 'تم التسليم', time: '', state: 'pending' as const },
  ];

  const previewProducts = items
    .map((ci) => PRODUCTS.find((p) => p.id === ci.productId))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const displayProducts =
    previewProducts.length > 0 ? previewProducts : PRODUCTS.slice(0, 3);

  return (
    <>
      <div className="app-header">
        <div className="app-header-row">
          <button type="button" className="icon-btn transparent" onClick={onBack} aria-label="رجوع">
            <ArrowRight size={20} />
          </button>
          <span className="app-header-title">تتبع الطلب</span>
          <button type="button" className="icon-btn transparent" aria-label="خيارات">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      <div className="screen-body" style={{ padding: '12px 13px 18px' }}>
        {/* Exact Rounded Yellow Status Card matching Screen 7 */}
        <div
          style={{
            background: '#F9DF0B',
            padding: '15px 14px',
            borderRadius: '16px',
            textAlign: 'center',
            marginBottom: '12px',
            boxShadow: '0 4px 12px rgba(249, 223, 11, 0.25)',
          }}
        >
          <div style={{ fontSize: '16px', fontWeight: 900, color: '#111111' }}>
            رقم الطلب {orderNumber}
          </div>
          <div style={{ fontSize: '14.5px', fontWeight: 800, color: '#141414', marginTop: '2px' }}>
            تم تأكيد الطلب بنجاح
          </div>
          <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#3F3F46', marginTop: '3px' }}>
            {orderDate}
          </div>
        </div>

        {/* Vertical Stepper Timeline Card */}
        <div className="card-white" style={{ padding: '16px 14px', marginBottom: '12px' }}>
          {steps.map((step, idx) => {
            const isLast = idx === steps.length - 1;
            const dotBg =
              step.state === 'done'
                ? '#16A34A'
                : step.state === 'active'
                ? '#F9DF0B'
                : '#D4D4D8';
            return (
              <div
                key={step.label}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  position: 'relative',
                  paddingBottom: isLast ? 0 : '17px',
                }}
              >
                {!isLast && (
                  <div
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '22px',
                      bottom: 0,
                      width: '2.5px',
                      background: step.state === 'done' ? '#16A34A' : '#E4E4E7',
                    }}
                  />
                )}
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: dotBg,
                    color: step.state === 'done' ? '#fff' : '#111',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    zIndex: 2,
                    boxShadow:
                      step.state === 'active' ? '0 0 0 4px rgba(249,223,11,0.35)' : 'none',
                  }}
                >
                  {step.state === 'done' && <Check size={13} strokeWidth={3} />}
                </div>

                <div style={{ flex: 1, marginTop: '-2px' }}>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: step.state === 'pending' ? 700 : 800,
                      color: step.state === 'pending' ? '#9A9A9A' : '#141414',
                    }}
                  >
                    {step.label}
                  </div>
                  {step.time && (
                    <div style={{ fontSize: '11.5px', color: '#767676', fontWeight: 600 }}>
                      {step.time}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <button
            type="button"
            className="btn-yellow"
            onClick={onTrackCourier}
            style={{ marginTop: '14px', height: '40px', fontSize: '13px' }}
          >
            <Navigation size={15} />
            <span>تتبع المندوب مباشرة</span>
          </button>
        </div>

        {/* Order Details Card */}
        <div className="card-white" style={{ padding: '14px' }}>
          <div style={{ fontSize: '14px', fontWeight: 900, marginBottom: '10px' }}>
            تفاصيل الطلب
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
            {displayProducts.slice(0, 4).map((prod) => (
              <div
                key={prod.id}
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '10px',
                  background: '#F7F7F7',
                  border: '1px solid #ECECEC',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ProductIllustration type={prod.visual} size={46} />
              </div>
            ))}
          </div>

          <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#141414', marginBottom: '5px' }}>
            {displayProducts.length} منتجات • {formatYER(total)}
          </div>
          <div style={{ fontSize: '12px', color: '#52525B', fontWeight: 600, marginBottom: '3px' }}>
            طريقة الدفع: {paymentMethod}
          </div>
          <div style={{ fontSize: '12px', color: '#52525B', fontWeight: 600 }}>
            منطقة التوصيل: {zoneName}
          </div>
        </div>
      </div>
    </>
  );
};
