import footballIcon from '../../icons/football.png';
import shoeIcon from '../../icons/sport-shoe.png';
import shirtIcon from '../../icons/casual-t-shirt-.png';
import accessoryIcon from '../../icons/accessory.png';
import sportsIcon from '../../icons/sports.png';
import { ProductIllustration } from '../components/ProductIllustration';
import React from 'react';
import {
  MapPin,
  Search,
  LayoutGrid,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import {
  CategoryKey,
  HOME_QUICK_CATEGORIES,
  PRODUCTS,
  Product,
  formatYER,
} from '../data/mockData';

interface HomeScreenProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onSelectProduct: (product: Product) => void;
  onViewAllOffers: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onSelectProduct,
  onViewAllOffers,
}) => {
  const displayProducts = PRODUCTS.filter((p) => {
    const matchesSearch =
      !searchQuery.trim() ||
      p.title.includes(searchQuery.trim()) ||
      p.category.includes(searchQuery.trim());
    return (searchQuery.trim() ? true : p.featuredOffer) && matchesSearch;
  });

  const renderCategoryIcon = (key: CategoryKey) => {
    const iconByCategory: Partial<Record<CategoryKey, string>> = {
      'كرة القدم': footballIcon,
      'أحذية': shoeIcon,
      'ملابس': shirtIcon,
      'الإكسسوارات': accessoryIcon,
      'أدوات رياضية': sportsIcon,
    };
    const src = iconByCategory[key];
    return src
      ? <img src={src} alt="" style={{ width: 38, height: 38, objectFit: 'contain' }} />
      : <LayoutGrid size={28} strokeWidth={2.1} />;
  };

  return (
    <>
      {/* Exact Dark Top Header */}
      <div className="app-header" style={{ paddingBottom: '12px' }}>
        <div className="app-header-row" style={{ marginBottom: '10px' }}>
          <BrandLogo variant="header" />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              color: '#FFFFFF',
              fontSize: '13.5px',
              fontWeight: 700,
            }}
          >
            <span>المكلا</span>
            <MapPin size={16} color="#FFFFFF" />
          </div>
        </div>

        {/* White Search Input */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '10px',
            height: '38px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            gap: '8px',
          }}
        >
          <Search size={17} color="#52525B" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن منتج أو تصنيف ..."
            style={{
              border: 'none',
              outline: 'none',
              width: '100%',
              fontSize: '12.5px',
              fontWeight: 600,
              color: '#141414',
              background: 'transparent',
            }}
          />
        </div>
      </div>

      <div className="screen-body" style={{ padding: '11px 13px 16px' }}>
        {/* Exact Hero Promotional Banner: dark left with runner, glowing yellow-gold right with bold Arabic typography */}
        <div
          onClick={onViewAllOffers}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onViewAllOffers();
          }}
          style={{
            position: 'relative',
            borderRadius: '14px',
            overflow: 'hidden',
            height: '124px',
            background:
              'linear-gradient(270deg, #16140A 0%, #241F09 36%, #8C7406 72%, #E5C70A 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px',
            marginBottom: '12px',
            cursor: 'pointer',
            boxShadow: '0 6px 16px rgba(0,0,0,0.14)',
          }}
        >
          {/* Right Text (RTL start) */}
          <div style={{ zIndex: 2, textAlign: 'right' }}>
            <div
              style={{
                fontSize: '21px',
                fontWeight: 900,
                color: '#F9DF0B',
                lineHeight: 1.2,
                textShadow: '0 2px 10px rgba(0,0,0,0.55)',
              }}
            >
              أقوى الماركات
            </div>
            <div
              style={{
                fontSize: '20px',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.25,
                textShadow: '0 2px 10px rgba(0,0,0,0.55)',
              }}
            >
              أفضل الأسعار
            </div>
          </div>

          {/* Left Shaded Runner Artwork */}
          <svg
            width="130"
            height="116"
            viewBox="0 0 150 130"
            fill="none"
            style={{ zIndex: 2, flexShrink: 0, marginLeft: '-6px' }}
          >
            <defs>
              <linearGradient id="runnerBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3F3F46" />
                <stop offset="50%" stopColor="#18181B" />
                <stop offset="100%" stopColor="#09090B" />
              </linearGradient>
            </defs>
            {/* Dynamic athlete sprinting */}
            <circle cx="84" cy="24" r="11" fill="url(#runnerBody)" />
            <path
              d="M72 36L96 41L116 56L108 64L91 52L84 74L108 98L98 112L74 88L58 104L36 122L28 113L52 91L63 72L52 54L34 62L29 52L55 39L72 36Z"
              fill="url(#runnerBody)"
            />
            {/* Rim lighting & yellow accent stripe */}
            <path
              d="M74 42L87 45L81 71L68 68Z"
              fill="#F9DF0B"
              opacity="0.88"
            />
            <path
              d="M55 39L72 36L96 41"
              stroke="rgba(249,223,11,0.55)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* 6 Category Tiles */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
            marginBottom: '14px',
          }}
        >
          {HOME_QUICK_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              className="card-white"
              style={{
                padding: '10px 6px 8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '7px',
                cursor: 'pointer',
                borderRadius: '14px',
              }}
            >
              <div
                style={{
                  width: '58px',
                  height: '52px',
                  borderRadius: '13px',
                  background: 'linear-gradient(145deg, #FFFFFF 0%, #F0F0F0 100%)',
                  border: '1px solid #E4E4E7',
                  color: '#111111',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {renderCategoryIcon(cat.key)}
              </div>
              <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#141414' }}>
                {cat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Special Offers Section */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '9px',
          }}
        >
          <h2 style={{ fontSize: '15.5px', fontWeight: 900, color: '#141414' }}>
            {searchQuery.trim() ? 'نتائج البحث' : 'عروض خاصة'}
          </h2>
          <button
            type="button"
            onClick={onViewAllOffers}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#767676',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            عرض الكل
          </button>
        </div>

        {displayProducts.length === 0 ? (
          <div
            className="card-white"
            style={{ padding: '24px', textAlign: 'center', color: '#767676', fontSize: '13px' }}
          >
            لا توجد منتجات مطابقة لبحثك "{searchQuery}"
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {displayProducts.map((product) => (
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
                  padding: '10px 10px 11px',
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
                    height: '94px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '6px',
                  }}
                >
                  <ProductIllustration type={product.visual} size={96} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '12.5px',
                      fontWeight: 800,
                      color: '#141414',
                      marginBottom: '2px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {product.title}
                  </div>
                  <div
                    style={{
                      fontSize: '13.5px',
                      fontWeight: 900,
                      color: '#A17C00',
                    }}
                  >
                    {formatYER(product.price)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
