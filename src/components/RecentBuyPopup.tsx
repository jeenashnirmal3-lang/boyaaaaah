import { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { STORE_ITEMS, StoreItem } from '../data/storeData';

interface RecentBuyPopupProps {
  onSelectItem: (item: StoreItem) => void;
}

// Sample player names (replace with real order feed later)
const PLAYER_NAMES = [
  'Rahul_FF',
  'Aarav_OP',
  'Vikram_99',
  'Kabir_YT',
  'Rohan_King',
  'Sahil_Pro',
  'Ankit_Gamer',
  'Aman_Draco',
  'Dev_Sniper',
  'Nikhil_X',
  'Arjun_Max',
  'Karan_Booyah',
];

const TIME_LABELS = ['Just now', '12s ago', '30s ago', '1m ago'];

interface PopupData {
  buyer: string;
  item: StoreItem;
  timeAgo: string;
}

function pickRandomOrder(): PopupData {
  const buyer = PLAYER_NAMES[Math.floor(Math.random() * PLAYER_NAMES.length)];
  const item = STORE_ITEMS[Math.floor(Math.random() * STORE_ITEMS.length)];
  const timeAgo = TIME_LABELS[Math.floor(Math.random() * TIME_LABELS.length)];
  return { buyer, item, timeAgo };
}

export default function RecentBuyPopup({ onSelectItem }: RecentBuyPopupProps) {
  const [popup, setPopup] = useState<PopupData | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;

    const triggerPopup = () => {
      setPopup(pickRandomOrder());
      setVisible(true);
      hideTimeout = setTimeout(() => {
        setVisible(false);
      }, 4500);
    };

    // Show first popup after 2.5s, then repeat every 8s
    const initialTimeout = setTimeout(triggerPopup, 2500);
    const interval = setInterval(triggerPopup, 8000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
      if (hideTimeout) clearTimeout(hideTimeout);
    };
  }, []);

  if (!popup) return null;

  return (
    <div
      className={`fixed bottom-4 left-4 right-4 sm:right-auto sm:w-80 z-40 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
      aria-live="polite"
    >
      <div
        onClick={() => onSelectItem(popup.item)}
        className="bg-[#13161D]/95 backdrop-blur-md border border-white/12 hover:border-amber-500/50 rounded-xl p-3 shadow-2xl flex items-center gap-3 cursor-pointer"
      >
        <img
          src={popup.item.image}
          alt={popup.item.name}
          referrerPolicy="no-referrer"
          className="w-11 h-11 rounded-lg object-cover bg-zinc-950 shrink-0"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
            <ShoppingBag className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="truncate font-medium text-zinc-200">
              {popup.buyer}
            </span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{popup.timeAgo}</span>
          </div>
          <p className="text-xs font-semibold text-zinc-50 truncate mt-0.5">
            Bought {popup.item.name}{' '}
            <span
              className="text-amber-400 tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              · ₹{popup.item.price.toLocaleString('en-IN')}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setVisible(false);
          }}
          aria-label="Close purchase alert"
          className="p-1 text-zinc-500 hover:text-zinc-200 transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
