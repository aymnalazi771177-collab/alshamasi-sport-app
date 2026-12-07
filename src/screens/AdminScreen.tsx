import React, { useState } from 'react';
import {
  ArrowRight,
  Menu,
  ClipboardList,
  ShoppingBag,
  Tag,
  Users,
  BarChart3,
  Settings,
} from 'lucide-react';
import { AdminOrder, PRODUCTS, formatYER } from '../data/mockData';

interface AdminScreenProps {
  orders: AdminOrder[];
  onCycleOrderStatus: (orderId: string) => void;
  onNotify: (msg: string) => void;
  onBack: () => void;
}

type AdminSection = 'overview' | 'orders' | 'products';

export const AdminScreen: React.FC<AdminScreenProps> = ({
  orders,
  onCycleOrderStatus,
  onNotify,
  onBack,
}) => {
  const [section, setSection] = useState<AdminSection>('overview');

  const tiles = [
    {
      id: 'orders',
      label: 'الطلبات',
      icon: <ClipboardList size={30} color="#EAB308" strokeWidth={2} />,
      action: () => setSection('orders'),
    },
    {
      id: 'products',
      label: 'المنتجات',
      icon: <ShoppingBag size={30} color="#EAB308" strokeWidth={2} />,
      action: () => setSection('products'),
    },
    {
      id: 'offers',
      label: 'العروض',
      icon: <Tag size={30} color="#EAB308" strokeWidth={2} />,
      action: () => onNotify('5 منتجات عليها خصومات نشطة حالياً'),
    },
    {
      id: 'customers',
      label: 'العملاء',
      icon: <Users size={30} color="#EAB308" strokeWidth={2} />,
      action: () => onNotify('عدد العملاء المسجلين في حضرموت: 312 عميل'),
    },
    {
      id: 'reports',
      label: 'التقارير',
      icon: <BarChart3 size={30} color="#EAB308" strokeWidth={2} />,
      action: () => onNotify('صافي نمو المبيعات الأسبوعي: +18%'),
    },
    {
      id: 'settings',
      label: 'الإعدادات',
      icon: <Settings size={30} color="#EAB308" strokeWidth={2} />,
      action: () => onNotify('متجر الشماسي - فرع المكلا الرئيسي'),
    },
  ];

  return (
    <>
      <div className="app-header">
        <div className="app-header-row">
          <button
            type="button"
            className="icon-btn transparent"
            onClick={section === 'overview' ? onBack : () => setSection('overview')}
            aria-label="رجوع"
          >
            <ArrowRight size={20} />
          </button>
          <span className="app-header-title">
            {section === 'overview'
              ? 'لوحة الإدارة'
              : section === 'orders'
              ? 'إدارة الطلبات'
              : 'إدارة المنتجات'}
          </span>
          <button
            type="button"
            className="icon-btn transparent"
            onClick={() => setSection('overview')}
            aria-label="القائمة"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <div className="screen-body" style={{ padding: '14px' }}>
        {section === 'overview' && (
          <>
            {/* Top 2 KPI Stat Cards matching screenshot 9 */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                marginBottom: '14px',
              }}
            >
              <div className="card-white" style={{ padding: '14px 10px', textAlign: 'center' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#6E6E6E', marginBottom: '4px' }}>
                  المبيعات اليوم
                </div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#111111' }}>
                  1,250,000 ر.ي
                </div>
              </div>

              <div className="card-white" style={{ padding: '14px 10px', textAlign: 'center' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#6E6E6E', marginBottom: '4px' }}>
                  إجمالي الطلبات
                </div>
                <div style={{ fontSize: '20px', fontWeight: 900, color: '#111111' }}>
                  {44 + orders.length}
                </div>
              </div>
            </div>

            {/* 2x3 Action Tiles */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '11px' }}>
              {tiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={tile.action}
                  className="card-white"
                  style={{
                    minHeight: '118px',
                    padding: '16px 10px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '14px',
                      background: '#FFFBEB',
                      border: '1px solid #FEF08A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {tile.icon}
                  </div>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: '#141414' }}>
                    {tile.label}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {section === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {orders.map((order) => (
              <div key={order.id} className="card-white" style={{ padding: '12px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '4px',
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 900 }}>{order.id}</span>
                  <button
                    type="button"
                    onClick={() => onCycleOrderStatus(order.id)}
                    style={{
                      border: 'none',
                      borderRadius: '999px',
                      padding: '3px 10px',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      background:
                        order.status === 'مكتمل'
                          ? '#DCFCE7'
                          : order.status === 'خرج للتوصيل'
                          ? '#FEF08A'
                          : '#F4F4F5',
                      color: '#111111',
                    }}
                  >
                    {order.status} ↻
                  </button>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 700 }}>{order.customer}</div>
                <div style={{ fontSize: '11.5px', color: '#6E6E6E', marginTop: '2px' }}>
                  {order.zone} • {order.payment} • {order.time}
                </div>
                <div style={{ fontSize: '13.5px', fontWeight: 900, marginTop: '6px' }}>
                  {formatYER(order.total)}
                </div>
              </div>
            ))}
          </div>
        )}

        {section === 'products' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {PRODUCTS.map((p) => (
              <div
                key={p.id}
                className="card-white"
                style={{
                  padding: '10px 12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 800 }}>{p.title}</div>
                  <div style={{ fontSize: '11.5px', color: '#6E6E6E' }}>{p.category}</div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 900 }}>{formatYER(p.price)}</div>
                  <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: 700 }}>متوفر</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
