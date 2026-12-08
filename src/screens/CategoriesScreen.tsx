import footballIcon from '../../icons/football.png';
import shoeIcon from '../../icons/sport-shoe.png';
import shirtIcon from '../../icons/casual-t-shirt-.png';
import accessoryIcon from '../../icons/accessory.png';
import sportsIcon from '../../icons/sports.png';
import { ProductIllustration } from '../components/ProductIllustration';
import React, { useState } from 'react';
import { ArrowRight, Search, X, House } from 'lucide-react';
import {
  CATEGORIES_GRID,
  CategoryKey,
  PRODUCTS,
  Product,
  formatYER,
} from '../data/mockData';

interface CategoriesScreenProps {
  selectedCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  onSelectProduct: (product: Product) => void;
  onBack: () => void;
}

const FILTER_TABS: CategoryKey[] = ['الكل', 'ملابس', 'أحذية', 'كرة القدم'];

export const CategoriesScreen: React.FC<CategoriesScreenProps> = ({
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onBack,
}) => {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');

  const showProductsList = selectedCategory !== 'الكل' || query.trim().length > 0;
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCat = selectedCategory === 'الكل' || p.category === selectedCategory;
    const matchQuery = !query.trim() || p.title.includes(query.trim());
    return matchCat && matchQuery;
  });

  return (
    <>
      <div className="app-header">
        <div className="app-header-row">
          <button type="button" className="icon-btn transparent" onClick={onBack} aria-label="رجوع">
            <ArrowRight size={20} />
          </button>
          <span className="app-header-title">الأقسام</span>
          <button
            type="button"
            className="icon-btn transparent"
            onClick={() => setShowSearch((prev) => !prev)}
            aria-label="بحث"
          >
            {showSearch ? <X size={19} /> : <Search size={19} />}
          </button>
        </div>

        {showSearch && (
          <div
            style={{
              marginTop: '8px',
              background: '#fff',
              borderRadius: '10px',
              padding: '0 10px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Search size={16} color="#767676" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث داخل الأقسام..."
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                fontSize: '12.5px',
                fontWeight: 600,
              }}
            />
          </div>
        )}

        {/* Exact 4 Filter Tabs matching Screen 3 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '7px',
            paddingTop: '10px',
          }}
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectCategory(tab)}
                style={{
                  border: 'none',
                  borderRadius: '9px',
                  padding: '6px 4px',
                  fontSize: '12px',
                  fontWeight: 800,
                  cursor: 'pointer',
                  background: active ? '#F9DF0B' : '#262626',
                  color: active ? '#111111' : '#E4E4E7',
                  transition: 'all 0.15s ease',
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="screen-body" style={{ padding: '12px 13px 18px' }}>
        {!showProductsList ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {CATEGORIES_GRID.map((item) => {
              const iconByCategory: Partial<Record<CategoryKey, string>> = {
                'أحذية': shoeIcon,
                'ملابس': shirtIcon,
                'أدوات رياضية': sportsIcon,
                'كرة القدم': footballIcon,
                'الرياضة المنزلية': sportsIcon,
                'الإكسسوارات': accessoryIcon,
              };
              return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectCategory(item.key)}
                className="card-white"
                style={{
                  padding: '12px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  minHeight: '152px',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.key === 'الرياضة المنزلية' ? (
                    <House size={76} strokeWidth={1.8} color="#141414" />
                  ) : (
                    <img src={iconByCategory[item.key] || sportsIcon} alt="" style={{ width: 96, height: 96, objectFit: 'contain' }} />
                  )}
                </div>
                <span style={{ fontSize: '13.5px', fontWeight: 800, color: '#141414', marginTop: '6px' }}>
                  {item.label}
                </span>
              </button>
              );
            })}
          </div>
        ) : (
          <>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <span style={{ fontSize: '13.5px', fontWeight: 800 }}>
                {selectedCategory === 'الكل' ? 'جميع المنتجات' : `قسم ${selectedCategory}`} ({filteredProducts.length})
              </span>
              {selectedCategory !== 'الكل' && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('الكل')}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#6E6E6E',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  عرض كل الأقسام
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onSelectProduct(product);
                  }}
                  className="card-white"
                  style={{
                    padding: '10px',
                    position: 'relative',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  {product.hasDiscount && <span className="discount-badge">خصم</span>}
                  <div
                    style={{
                      height: '92px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <ProductIllustration type={product.visual} size={92} />
                  </div>
                  <div>
                    <div style={{ fontSize: '12.5px', fontWeight: 800, color: '#141414', marginBottom: '2px' }}>
                      {product.title}
                    </div>
                    <div style={{ fontSize: '13.5px', fontWeight: 900, color: '#A17C00' }}>
                      {formatYER(product.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};
