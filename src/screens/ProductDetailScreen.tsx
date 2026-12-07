import React, { useState } from 'react';
import {
  ArrowRight,
  Heart,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { Product, formatYER } from '../data/mockData';
import { ProductIllustration } from '../components/ProductIllustration';

interface ProductDetailScreenProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onBack: () => void;
}

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onBack,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '#141414');
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('42') ? '42' : product.sizes[0] || 'M'
  );
  const [openAccordion, setOpenAccordion] = useState<'desc' | 'features' | 'return' | null>(null);
  const [slideIndex, setSlideIndex] = useState(1);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#111111', overflow: 'hidden' }}>
      <div
        style={{
          background: 'radial-gradient(circle at center, #2A2A2E 0%, #111111 75%)',
          padding: '6px 14px 18px',
          position: 'relative',
          minHeight: '225px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div className="app-header-row">
          <button type="button" className="icon-btn transparent" onClick={onBack} aria-label="رجوع">
            <ArrowRight size={20} />
          </button>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="icon-btn transparent"
              onClick={() => onToggleFavorite(product.id)}
              aria-label="المفضلة"
            >
              <Heart
                size={20}
                color={isFavorite ? '#F9DF0B' : '#FFFFFF'}
                fill={isFavorite ? '#F9DF0B' : 'none'}
              />
            </button>
            <button
              type="button"
              className="icon-btn transparent"
              onClick={() => setSlideIndex((prev) => (prev >= 5 ? 1 : prev + 1))}
              aria-label="الصورة التالية"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px 0 6px',
          }}
        >
          <ProductIllustration type={product.visual} accentColor={selectedColor} size={185} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <span
            style={{
              background: 'rgba(255,255,255,0.16)',
              color: '#fff',
              fontSize: '11px',
              fontWeight: 700,
              padding: '2px 9px',
              borderRadius: '999px',
            }}
          >
            {slideIndex}/5
          </span>
        </div>
      </div>

      <div
        className="screen-body"
        style={{
          background: '#FFFFFF',
          borderTopLeftRadius: '22px',
          borderTopRightRadius: '22px',
          padding: '18px 16px 24px',
        }}
      >
        <h1 style={{ fontSize: '19px', fontWeight: 900, color: '#141414', marginBottom: '4px' }}>
          {product.title}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <div style={{ display: 'flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={14} color="#F9DF0B" fill="#F9DF0B" />
            ))}
          </div>
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#6E6E6E' }}>
            ({product.reviewsCount} تقييم)
          </span>
        </div>

        <div style={{ marginBottom: '14px' }}>
          <span style={{ fontSize: '20px', fontWeight: 900, color: '#A17C00' }}>
            {formatYER(product.price)}
          </span>
        </div>

        <div style={{ marginBottom: '14px' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#141414', marginBottom: '8px' }}>
            اللون
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {product.colors.map((color) => {
              const active = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  aria-label={`اختيار لون ${color}`}
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    background: color,
                    border: active ? '2.5px solid #F9DF0B' : '1.5px solid #D4D4D8',
                    outline: active ? '2px solid #111111' : 'none',
                    cursor: 'pointer',
                  }}
                />
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: '18px' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#141414', marginBottom: '8px' }}>
            المقاس
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  style={{
                    minWidth: '40px',
                    height: '38px',
                    padding: '0 10px',
                    borderRadius: '50%',
                    border: active ? '1.5px solid #F9DF0B' : '1px solid #E4E4E7',
                    background: active ? '#F9DF0B' : '#FFFFFF',
                    color: '#111111',
                    fontSize: '13px',
                    fontWeight: active ? 900 : 700,
                    cursor: 'pointer',
                  }}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="btn-yellow"
          onClick={() => onAddToCart(product, selectedColor, selectedSize)}
          style={{ marginBottom: '16px' }}
        >
          <ShoppingCart size={18} strokeWidth={2.4} />
          <span>أضف إلى السلة</span>
        </button>

        <div style={{ borderTop: '1px solid #ECECEC' }}>
          {[
            { id: 'desc' as const, title: 'وصف المنتج', body: product.description },
            { id: 'features' as const, title: 'مميزات المنتج', body: product.features.join(' • ') },
            { id: 'return' as const, title: 'سياسة الإرجاع', body: product.returnPolicy },
          ].map((sec) => {
            const isOpen = openAccordion === sec.id;
            return (
              <div key={sec.id} style={{ borderBottom: '1px solid #ECECEC' }}>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(isOpen ? null : sec.id)}
                  style={{
                    width: '100%',
                    padding: '12px 2px',
                    border: 'none',
                    background: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '13.5px',
                    fontWeight: 800,
                    color: '#141414',
                    cursor: 'pointer',
                  }}
                >
                  <span>{sec.title}</span>
                  {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                </button>
                {isOpen && (
                  <p style={{ fontSize: '12.5px', color: '#52525B', lineHeight: 1.65, paddingBottom: '12px' }}>
                    {sec.body}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
