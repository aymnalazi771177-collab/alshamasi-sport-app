import React from 'react';
import { ArrowRight, Trash2, X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CartItem, PRODUCTS, DeliveryZone, formatYER } from '../data/mockData';
import { ProductIllustration } from '../components/ProductIllustration';

interface CartScreenProps {
  items: CartItem[];
  deliveryZone: DeliveryZone;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  onBack: () => void;
  onBrowseStore: () => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({
  items,
  deliveryZone,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onBack,
  onBrowseStore,
}) => {
  const enrichedItems = items
    .map((ci) => {
      const product = PRODUCTS.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const deliveryFee = enrichedItems.length > 0 ? deliveryZone.fee : 0;
  const total = subtotal + deliveryFee;

  return (
    <>
      <div className="app-header">
        <div className="app-header-row">
          <button type="button" className="icon-btn transparent" onClick={onBack} aria-label="رجوع">
            <ArrowRight size={20} />
          </button>
          <span className="app-header-title">سلة المشتريات</span>
          <button
            type="button"
            className="icon-btn transparent"
            onClick={onClearCart}
            aria-label="إفراغ السلة"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div
        className="screen-body"
        style={{
          padding: '12px 14px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        {enrichedItems.length === 0 ? (
          <div
            className="card-white"
            style={{
              padding: '36px 20px',
              textAlign: 'center',
              marginTop: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <ShoppingBag size={42} color="#9A9A9A" />
            <div style={{ fontSize: '15px', fontWeight: 800 }}>سلة المشتريات فارغة</div>
            <p style={{ fontSize: '12.5px', color: '#767676' }}>
              أضف منتجاتك الرياضية المفضلة من متجر الشماسي
            </p>
            <button type="button" className="btn-yellow" onClick={onBrowseStore}>
              تصفح المنتجات
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {enrichedItems.map(({ product, quantity, selectedSize }) => (
                <div
                  key={`${product.id}-${selectedSize}`}
                  className="card-white"
                  style={{
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '66px',
                      height: '66px',
                      borderRadius: '12px',
                      background: '#F7F7F7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <ProductIllustration type={product.visual} size={62} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '2px',
                      }}
                    >
                      <span style={{ fontSize: '13.5px', fontWeight: 800, color: '#141414' }}>
                        {product.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#9A9A9A',
                          cursor: 'pointer',
                          padding: '2px',
                        }}
                        aria-label="حذف"
                      >
                        <X size={15} />
                      </button>
                    </div>

                    <div style={{ fontSize: '12px', color: '#767676', marginBottom: '6px' }}>
                      المقاس: {selectedSize}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span style={{ fontSize: '13.5px', fontWeight: 900, color: '#111111' }}>
                        {formatYER(product.price * quantity)}
                      </span>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          background: '#F4F4F5',
                          borderRadius: '8px',
                          padding: '3px 8px',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: '#141414',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                          aria-label="إنقاص الكمية"
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontSize: '13px', fontWeight: 800, minWidth: '16px', textAlign: 'center' }}>
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: '#141414',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                          aria-label="زيادة الكمية"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="card-white" style={{ padding: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    color: '#52525B',
                    fontWeight: 600,
                    marginBottom: '8px',
                  }}
                >
                  <span>قيمة المنتجات</span>
                  <span style={{ color: '#141414', fontWeight: 800 }}>{formatYER(subtotal)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    color: '#52525B',
                    fontWeight: 600,
                    marginBottom: '10px',
                  }}
                >
                  <span>رسوم التوصيل ({deliveryZone.name})</span>
                  <span style={{ color: '#141414', fontWeight: 800 }}>{formatYER(deliveryFee)}</span>
                </div>

                <div
                  style={{
                    background: '#FFF7B2',
                    borderRadius: '10px',
                    padding: '9px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 900, color: '#111111' }}>الإجمالي</span>
                  <span style={{ fontSize: '16px', fontWeight: 900, color: '#111111' }}>
                    {formatYER(total)}
                  </span>
                </div>
              </div>

              <button type="button" className="btn-yellow" onClick={onCheckout}>
                متابعة الطلب
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};
