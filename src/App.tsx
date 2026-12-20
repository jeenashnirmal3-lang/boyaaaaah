import { useState } from 'react';
import {
  Category,
  OrderDetails,
  PlayerProfile,
  QrAsset,
  STORE_ITEMS,
  StoreItem,
} from './data/storeData';
import StorePage from './pages/StorePage';
import UidSearchPage from './pages/UidSearchPage';
import PaymentPage from './pages/PaymentPage';
import OrderReceivedPage from './pages/OrderReceivedPage';
import RecentBuyPopup from './components/RecentBuyPopup';

type PageRoute = 'store' | 'uid' | 'payment' | 'received';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('store');
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedItem, setSelectedItem] = useState<StoreItem>(STORE_ITEMS[0]);
  const [verifiedPlayer, setVerifiedPlayer] = useState<PlayerProfile | null>(
    null
  );
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(
    null
  );

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavCategory = (category: Category) => {
    setActiveCategory(category);
    navigateTo('store');
    setTimeout(() => {
      const el = document.getElementById('catalog');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleSelectItem = (item: StoreItem) => {
    setSelectedItem(item);
    navigateTo('uid');
  };

  const handleProceedToPayment = (player: PlayerProfile) => {
    setVerifiedPlayer(player);
    navigateTo('payment');
  };

  const handleCompleteOrder = (qrUsed: QrAsset) => {
    if (!verifiedPlayer) return;
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    setCompletedOrder({
      orderId: `#BV-${randomNum}`,
      item: selectedItem,
      player: verifiedPlayer,
      qr: qrUsed,
      completedAt: now,
    });
    navigateTo('received');
  };

  const handleReturnToStore = () => {
    setVerifiedPlayer(null);
    setCompletedOrder(null);
    navigateTo('store');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0D11] text-zinc-100">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#0B0D11]/90 backdrop-blur-md border-b border-white/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavCategory('all')}
            className="text-xl font-bold tracking-tight text-zinc-50 hover:text-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Booyah Vault
          </button>

          {/* Zone 2: 4 Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400"
            aria-label="Store categories"
          >
            <button
              type="button"
              onClick={() => handleNavCategory('diamonds')}
              className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Diamonds
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('evo')}
              className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Evo Guns
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('emotes')}
              className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Emotes
            </button>
            <button
              type="button"
              onClick={() => handleNavCategory('passes')}
              className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Membership
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleNavCategory('all')}
              className="px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {currentPage === 'store' ? 'Top Up Now' : 'All Deals'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Page View */}
      <main className="flex-1">
        {currentPage === 'store' && (
          <StorePage
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectItem={handleSelectItem}
          />
        )}

        {currentPage === 'uid' && (
          <UidSearchPage
            item={selectedItem}
            initialPlayer={verifiedPlayer}
            onBack={() => navigateTo('store')}
            onProceedToPayment={handleProceedToPayment}
          />
        )}

        {currentPage === 'payment' && verifiedPlayer && (
          <PaymentPage
            item={selectedItem}
            player={verifiedPlayer}
            onBack={() => navigateTo('uid')}
            onCompleteOrder={handleCompleteOrder}
          />
        )}

        {currentPage === 'received' && completedOrder && (
          <OrderReceivedPage
            order={completedOrder}
            onReturnToStore={handleReturnToStore}
          />
        )}
      </main>

      {/* Minimal Store Footer */}
      <footer className="border-t border-white/8 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <span>Booyah Vault · Free Fire Top-Up Store</span>
          <span>Instant UID Top-Up · Direct UPI QR Checkout</span>
        </div>
      </footer>

      {/* Periodic Recent Purchase Popup (on Store page) */}
      {currentPage === 'store' && (
        <RecentBuyPopup onSelectItem={handleSelectItem} />
      )}
    </div>
  );
}
