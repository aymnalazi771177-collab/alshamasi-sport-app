import React, { useState } from 'react';
import { ArrowRight, MoreVertical, MapPin, Landmark } from 'lucide-react';
import {
  DELIVERY_ZONES,
  DeliveryZone,
  EXCHANGE_COMPANIES,
  formatYER,
} from '../data/mockData';

interface CheckoutScreenProps {
  subtotal: number;
  selectedZone: DeliveryZone;
  onChangeZone: (zone: DeliveryZone) => void;
  onConfirmOrder: (details: {
    customerName: string;
    phone: string;
    address: string;
    paymentMethod: string;
  }) => void;
  onBack: () => void;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({
  subtotal,
  selectedZone,
  onChangeZone,
  onConfirmOrder,
  onBack,
}) => {
  const [customerName, setCustomerName] = useState('أحمد محمد سالم');
  const [phone, setPhone] = useState('777123456');
  const [address, setAddress] = useState('المكلا - حي السلام - بجانب جامع السلام');
  const [paymentType, setPaymentType] = useState<'cod' | 'exchange'>('exchange');
  const [exchangeId, setExchangeId] = useState(EXCHANGE_COMPANIES[0].id);

  const selectedExchange =
    EXCHANGE_COMPANIES.find((c) => c.id === exchangeId) || EXCHANGE_COMPANIES[0];
  const total = subtotal + selectedZone.fee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paymentLabel =
      paymentType === 'cod'
        ? 'الدفع عند الاستلام'
        : `تحويل عبر شركة صرافة - ${selectedExchange.name}`;
    onConfirmOrder({
      customerName: customerName.trim() || 'أحمد محمد سالم',
      phone: phone.trim() || '777123456',
      address: address.trim() || 'المكلا - حي السلام',
      paymentMethod: paymentLabel,
    });
  };

  return (
    <>
      <div className="app-header">
        <div className="app-header-row">
          <button type="button" className="icon-btn transparent" onClick={onBack} aria-label="رجوع">
            <ArrowRight size={20} />
          </button>
          <span className="app-header-title">إتمام الطلب</span>
          <button type="button" className="icon-btn transparent" aria-label="خيارات">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="screen-body"
        style={{ padding: '12px 13px 18px', display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <div className="card-white" style={{ padding: '13px', borderRadius: '16px' }}>
          <div style={{ fontSize: '14px', fontWeight: 900, textAlign: 'center', marginBottom: '10px' }}>
            بيانات المستلم
          </div>

          <label style={{ display: 'block', marginBottom: '8px' }}>
            <span style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#6E6E6E', marginBottom: '3px', textAlign: 'center' }}>
              الاسم الكامل
            </span>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              style={{
                width: '100%',
                height: '38px',
                borderRadius: '999px',
                border: '1px solid #E4E4E7',
                background: '#F4F4F5',
                padding: '0 14px',
                fontSize: '12.5px',
                fontWeight: 800,
                textAlign: 'center',
              }}
            />
          </label>

          <label style={{ display: 'block', marginBottom: '8px' }}>
            <span style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#6E6E6E', marginBottom: '3px', textAlign: 'center' }}>
              رقم الهاتف
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: '100%',
                height: '38px',
                borderRadius: '999px',
                border: '1px solid #E4E4E7',
                background: '#F4F4F5',
                padding: '0 14px',
                fontSize: '12.5px',
                fontWeight: 800,
                direction: 'ltr',
                textAlign: 'center',
              }}
            />
          </label>

          <label style={{ display: 'block' }}>
            <span style={{ display: 'block', fontSize: '11px', fontWeight: 700, color: '#6E6E6E', marginBottom: '3px', textAlign: 'center' }}>
              العنوان
            </span>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{
                width: '100%',
                height: '38px',
                borderRadius: '999px',
                border: '1px solid #E4E4E7',
                background: '#F4F4F5',
                padding: '0 14px',
                fontSize: '12px',
                fontWeight: 800,
                textAlign: 'center',
              }}
            />
          </label>
        </div>

        {/* Delivery Zone Card */}
        <div className="card-white" style={{ padding: '12px 13px', borderRadius: '16px' }}>
          <div style={{ fontSize: '13.5px', fontWeight: 900, marginBottom: '8px' }}>
            منطقة التوصيل
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid #E4E4E7',
              borderRadius: '12px',
              background: '#FAFAFA',
              padding: '0 10px',
              height: '40px',
            }}
          >
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: '#FFF7B2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MapPin size={14} color="#A17C00" />
            </div>
            <select
              value={selectedZone.id}
              onChange={(e) => {
                const found = DELIVERY_ZONES.find((z) => z.id === e.target.value);
                if (found) onChangeZone(found);
              }}
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '13px',
                fontWeight: 800,
              }}
            >
              {DELIVERY_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginTop: '6px', fontSize: '12px', fontWeight: 700, color: '#52525B' }}>
            رسوم التوصيل: <strong style={{ color: '#111111' }}>{formatYER(selectedZone.fee)}</strong>
          </div>
        </div>

        {/* Payment Method Card */}
        <div className="card-white" style={{ padding: '12px 13px', borderRadius: '16px' }}>
          <div style={{ fontSize: '13.5px', fontWeight: 900, marginBottom: '7px' }}>
            طريقة الدفع
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 4px',
              cursor: 'pointer',
              fontSize: '12.5px',
              fontWeight: 700,
            }}
          >
            <span>الدفع عند الاستلام</span>
            <input
              type="radio"
              name="paymentType"
              checked={paymentType === 'cod'}
              onChange={() => setPaymentType('cod')}
              style={{ accentColor: '#111111', width: '16px', height: '16px' }}
            />
          </label>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 4px',
              cursor: 'pointer',
              fontSize: '12.5px',
              fontWeight: 700,
            }}
          >
            <span>تحويل عبر شركة صرافة</span>
            <input
              type="radio"
              name="paymentType"
              checked={paymentType === 'exchange'}
              onChange={() => setPaymentType('exchange')}
              style={{ accentColor: '#111111', width: '16px', height: '16px' }}
            />
          </label>

          {paymentType === 'exchange' && (
            <div style={{ marginTop: '6px', paddingTop: '7px', borderTop: '1px solid #EFEFEF' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 800, marginBottom: '5px', color: '#52525B' }}>
                اختر شركة الصرافة
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '1px solid #E4E4E7',
                  borderRadius: '12px',
                  background: '#FAFAFA',
                  padding: '0 10px',
                  height: '40px',
                }}
              >
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: '#EEF2FF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Landmark size={14} color="#1E3A8A" />
                </div>
                <select
                  value={exchangeId}
                  onChange={(e) => setExchangeId(e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontSize: '13px',
                    fontWeight: 800,
                  }}
                >
                  {EXCHANGE_COMPANIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div
                style={{
                  marginTop: '6px',
                  background: '#FFF7B2',
                  borderRadius: '8px',
                  padding: '5px 10px',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#111111',
                }}
              >
                {selectedExchange.accountHint}
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="btn-yellow"
          style={{ justifyContent: 'space-between', padding: '0 16px', borderRadius: '999px' }}
        >
          <span>تأكيد الطلب</span>
          <span
            style={{
              background: '#111111',
              color: '#F9DF0B',
              borderRadius: '999px',
              padding: '3px 11px',
              fontSize: '12px',
              fontWeight: 800,
            }}
          >
            الإجمالي {formatYER(total)}
          </span>
        </button>
      </form>
    </>
  );
};
