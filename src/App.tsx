import React, { useState, useRef } from 'react';
import {
  AdminOrder,
  CartItem,
  CategoryKey,
  DELIVERY_ZONES,
  DeliveryZone,
  INITIAL_ADMIN_ORDERS,
  INITIAL_CART,
  PRODUCTS,
  Product,
  ScreenId,
} from './data/mockData';
import { StatusBar } from './components/StatusBar';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './screens/SplashScreen';
import { HomeScreen } from './screens/HomeScreen';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { TrackingScreen } from './screens/TrackingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AdminScreen } from './screens/AdminScreen';
import { CourierScreen } from './screens/CourierScreen';

const SCREEN_TABS: { id: ScreenId; label: string }[] = [
  { id: 'splash', label: '1. البداية' },
  { id: 'home', label: '2. الرئيسية' },
  { id: 'categories', label: '3. الأقسام' },
  { id: 'product', label: '4. المنتج' },
  { id: 'cart', label: '5. السلة' },
  { id: 'checkout', label: '6. إتمام الطلب' },
  { id: 'tracking', label: '7. تتبع الطلب' },
  { id: 'profile', label: '8. حسابي' },
  { id: 'admin', label: '9. لوحة الإدارة' },
  { id: 'courier', label: '10. المندوب' },
];

export const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [prevScreen, setPrevScreen] = useState<ScreenId>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('الكل');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [favorites, setFavorites] = useState<string[]>(['prod-shoe']);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>(DELIVERY_ZONES[0]);
  const [adminOrders, setAdminOrders] = useState<AdminOrder[]>(INITIAL_ADMIN_ORDERS);

  const [activeOrder, setActiveOrder] = useState({
    orderNumber: '#4587',
    orderDate: '2025/05/24 - 10:30 ص',
    items: INITIAL_CART,
    total: 40500,
    paymentMethod: 'تحويل عبر شركة صرافة - الكريمي',
    zoneName: 'المكلا',
  });

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const navigateTo = (next: ScreenId) => {
    if (next !== screen) {
      setPrevScreen(screen);
      setScreen(next);
    }
  };

  const goBack = () => {
    const fallback: ScreenId = prevScreen === screen ? 'home' : prevScreen;
    setScreen(fallback === 'splash' ? 'home' : fallback);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, ci) => {
    const p = PRODUCTS.find((prod) => prod.id === ci.productId);
    return sum + (p ? p.price * ci.quantity : 0);
  }, 0);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('product');
  };

  const handleSelectCategory = (category: CategoryKey) => {
    setSelectedCategory(category);
    navigateTo('categories');
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة إلى المفضلة');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleAddToCart = (product: Product, color: string, size: string) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.selectedSize === size
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          quantity: 1,
          selectedColor: color,
          selectedSize: size,
        },
      ];
    });
    showToast(`تمت إضافة "${product.title}" إلى السلة`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    showToast('تم حذف المنتج من السلة');
  };

  const handleConfirmOrder = (details: {
    customerName: string;
    phone: string;
    address: string;
    paymentMethod: string;
  }) => {
    const orderNum = `#${4588 + adminOrders.length - 4}`;
    const orderTotal = cartSubtotal + deliveryZone.fee;
    const now = new Date();
    const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}/${String(now.getDate()).padStart(2, '0')} - الآن`;

    setActiveOrder({
      orderNumber: orderNum,
      orderDate: dateStr,
      items: cart,
      total: orderTotal,
      paymentMethod: details.paymentMethod,
      zoneName: deliveryZone.name,
    });

    setAdminOrders((prev) => [
      {
        id: orderNum,
        customer: details.customerName,
        zone: details.address,
        total: orderTotal,
        payment: details.paymentMethod.includes('الكريمي')
          ? 'الكريمي'
          : details.paymentMethod,
        status: 'جديد',
        time: 'الآن',
      },
      ...prev,
    ]);

    showToast(`تم تأكيد طلبك ${orderNum} بنجاح`);
    navigateTo('tracking');
  };

  const handleCycleOrderStatus = (orderId: string) => {
    const orderCycle: AdminOrder['status'][] = [
      'جديد',
      'قيد التجهيز',
      'خرج للتوصيل',
      'مكتمل',
    ];
    setAdminOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const nextIdx = (orderCycle.indexOf(o.status) + 1) % orderCycle.length;
        return { ...o, status: orderCycle[nextIdx] };
      })
    );
    showToast(`تم تحديث حالة الطلب ${orderId}`);
  };

  const showBottomNav =
    screen === 'home' ||
    screen === 'categories' ||
    screen === 'cart' ||
    screen === 'profile' ||
    screen === 'tracking';

  return (
    <div className="app-stage">
      {/* Quick screen-preview bar */}
      <div className="desktop-toolbar">
        <div className="toolbar-brand">
          <span
            style={{
              background: '#F9DF0B',
              color: '#111',
              borderRadius: '8px',
              padding: '3px 8px',
              fontWeight: 900,
              fontSize: '12px',
            }}
          >
            الشماسي
          </span>
          <span>معاينة جميع الشاشات (10 واجهات تفاعلية)</span>
        </div>

        <div className="toolbar-pills">
          {SCREEN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`toolbar-pill ${screen === tab.id ? 'active' : ''}`}
              onClick={() => navigateTo(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Phone Frame */}
      <main className="phone-frame" aria-label="تطبيق الشماسي">
        <StatusBar variant={screen === 'splash' ? 'yellow' : 'dark'} />

        {screen === 'splash' && <SplashScreen onStart={() => navigateTo('home')} />}

        {screen === 'home' && (
          <HomeScreen
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectCategory={handleSelectCategory}
            onSelectProduct={handleSelectProduct}
            onViewAllOffers={() => {
              setSelectedCategory('الكل');
              navigateTo('categories');
            }}
          />
        )}

        {screen === 'categories' && (
          <CategoriesScreen
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onSelectProduct={handleSelectProduct}
            onBack={goBack}
          />
        )}

        {screen === 'product' && (
          <ProductDetailScreen
            product={selectedProduct}
            isFavorite={favorites.includes(selectedProduct.id)}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onBack={goBack}
          />
        )}

        {screen === 'cart' && (
          <CartScreen
            items={cart}
            deliveryZone={deliveryZone}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => {
              setCart([]);
              showToast('تم إفراغ السلة');
            }}
            onCheckout={() => navigateTo('checkout')}
            onBack={goBack}
            onBrowseStore={() => navigateTo('home')}
          />
        )}

        {screen === 'checkout' && (
          <CheckoutScreen
            subtotal={cartSubtotal}
            selectedZone={deliveryZone}
            onChangeZone={setDeliveryZone}
            onConfirmOrder={handleConfirmOrder}
            onBack={goBack}
          />
        )}

        {screen === 'tracking' && (
          <TrackingScreen
            orderNumber={activeOrder.orderNumber}
            orderDate={activeOrder.orderDate}
            items={activeOrder.items}
            total={activeOrder.total}
            paymentMethod={activeOrder.paymentMethod}
            zoneName={activeOrder.zoneName}
            onTrackCourier={() => navigateTo('courier')}
            onBack={goBack}
          />
        )}

        {screen === 'profile' && (
          <ProfileScreen
            favoritesCount={favorites.length}
            onOpenOrders={() => navigateTo('tracking')}
            onOpenAdmin={() => navigateTo('admin')}
            onNotify={showToast}
            onBack={goBack}
          />
        )}

        {screen === 'admin' && (
          <AdminScreen
            orders={adminOrders}
            onCycleOrderStatus={handleCycleOrderStatus}
            onNotify={showToast}
            onBack={goBack}
          />
        )}

        {screen === 'courier' && (
          <CourierScreen
            onOpenCart={() => navigateTo('cart')}
            onNotify={showToast}
            onBack={goBack}
          />
        )}

        {toast && (
          <div className="phone-toast" role="status">
            <span>{toast}</span>
            {screen === 'product' && (
              <button
                type="button"
                onClick={() => navigateTo('cart')}
                style={{
                  border: 'none',
                  background: '#F9DF0B',
                  color: '#111',
                  borderRadius: '8px',
                  padding: '3px 9px',
                  fontSize: '11px',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                عرض السلة
              </button>
            )}
          </div>
        )}

        {showBottomNav && (
          <BottomNav
            activeScreen={screen}
            cartCount={totalCartCount}
            onNavigate={navigateTo}
          />
        )}
      </main>
    </div>
  );
};

export default App;
