import React, { useMemo, useState } from 'react';
import { DELIVERY_ZONES, MENU_ITEMS } from './data/menuData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TenMinPromise from './components/TenMinPromise';
import MenuSection from './components/MenuSection';
import SubscriptionsBanner from './components/SubscriptionsBanner';
import CustomizeModal from './components/CustomizeModal';
import CartDrawer from './components/CartDrawer';
import LiveOrderTracker from './components/LiveOrderTracker';
import Footer from './components/Footer';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

export default function App() {
  const [selectedZone, setSelectedZone] = useState(DELIVERY_ZONES[0]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const addToCart = ({ item, qty = 1, unitPrice = item.price, customization = null }) => {
    const customSig = customization
      ? `${customization.vessel}-${customization.sugar}-${customization.strength}`
      : 'standard';
    const cartKey = `${item.id}::${customSig}`;

    setCart((prev) => {
      const existing = prev.find((e) => e.cartKey === cartKey);
      if (existing) {
        return prev.map((e) => (e.cartKey === cartKey ? { ...e, qty: e.qty + qty } : e));
      }
      return [...prev, { cartKey, item, qty, unitPrice, customization }];
    });

    showToast(`Added ${qty}x ${item.name} to tray`);
  };

  const handleQuickAdd = (item) => {
    const defaultCustom = item.customizable
      ? { vessel: 'Clay Kulhad', sugar: 'Classic Sweet', strength: 'Balanced Brew' }
      : null;
    addToCart({ item, qty: 1, unitPrice: item.price, customization: defaultCustom });
  };

  const handleSelectFlask = (flaskId) => {
    const flask = MENU_ITEMS.find((i) => i.id === flaskId);
    if (flask) {
      handleQuickAdd(flask);
      setCartOpen(true);
    }
  };

  const handleUpdateQty = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((e) => e.cartKey !== cartKey));
      return;
    }
    setCart((prev) => prev.map((e) => (e.cartKey === cartKey ? { ...e, qty: nextQty } : e)));
  };

  const handlePlaceOrder = (orderDetails) => {
    const orderId = `ZC${Math.floor(1000 + Math.random() * 9000)}`;
    setActiveOrder({ id: orderId, ...orderDetails });
    setCart([]);
    setCartOpen(false);
    setTrackerOpen(true);
  };

  const cartCount = cart.reduce((sum, entry) => sum + entry.qty, 0);
  const cartTotal = cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);

  return (
    <div className="min-h-screen bg-cream-50 text-chai-950">
      <Navbar
        selectedZone={selectedZone}
        onSelectZone={setSelectedZone}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        activeOrder={activeOrder}
        onOpenTracker={() => setTrackerOpen(true)}
      />

      <main>
        <HeroSection
          selectedZone={selectedZone}
          onQuickOrderMasala={() => {
            handleQuickAdd(MENU_ITEMS[0]);
            setCartOpen(true);
          }}
        />

        <TenMinPromise />

        <MenuSection
          items={filteredItems}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onQuickAdd={handleQuickAdd}
          onCustomize={(item) => setCustomizingItem(item)}
        />

        <SubscriptionsBanner onSelectFlask={handleSelectFlask} />
      </main>

      <Footer />

      {/* Mobile Floating Cart Pill */}
      {cartCount > 0 && !cartOpen && (
        <div className="fixed bottom-4 left-4 right-4 z-30 flex justify-center sm:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex w-full max-w-sm items-center justify-between rounded-full bg-chai-900 px-5 py-3.5 text-sm font-bold text-cream-50 shadow-2xl"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-saffron-400" />
              {cartCount} {cartCount === 1 ? 'item' : 'items'} · ₹{cartTotal}
            </span>
            <span className="text-saffron-400">View Tray →</span>
          </button>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-chai-900 px-4 py-2.5 text-xs font-semibold text-cream-50 shadow-xl sm:bottom-6 sm:right-6">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <CustomizeModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onConfirm={addToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onQuickAdd={handleQuickAdd}
        selectedZone={selectedZone}
        onPlaceOrder={handlePlaceOrder}
      />

      <LiveOrderTracker
        order={activeOrder}
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
      />
    </div>
  );
}
