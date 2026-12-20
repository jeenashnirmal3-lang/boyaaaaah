import { useState, FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { PlayerProfile, StoreItem } from '../data/storeData';

interface UidSearchPageProps {
  item: StoreItem;
  initialPlayer: PlayerProfile | null;
  onBack: () => void;
  onProceedToPayment: (player: PlayerProfile) => void;
}

export default function UidSearchPage({
  item,
  initialPlayer,
  onBack,
  onProceedToPayment,
}: UidSearchPageProps) {
  const [uidInput, setUidInput] = useState(initialPlayer?.uid ?? '');
  const [isBuffering, setIsBuffering] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = uidInput.replace(/\D/g, '');
    if (cleaned.length < 8 || cleaned.length > 12) {
      setErrorMsg('Please enter a valid 8 to 12 digit Free Fire UID.');
      return;
    }

    setErrorMsg('');
    setIsBuffering(true);

    // Brief buffer before moving directly to the QR Payment page
    setTimeout(() => {
      setIsBuffering(false);
      onProceedToPayment({
        uid: cleaned,
        name: `UID ${cleaned}`,
        level: 0,
        region: 'India (IND)',
      });
    }, 1100);
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 pb-16">
      {/* Back & Steps Header */}
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/8">
        <button
          type="button"
          onClick={onBack}
          disabled={isBuffering}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 disabled:opacity-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </button>

        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span>01. Item</span>
          <span aria-hidden="true">·</span>
          <span className="text-amber-400 font-semibold">02. Enter UID</span>
          <span aria-hidden="true">·</span>
          <span>03. QR Pay</span>
        </div>
      </div>

      {/* Compact Selected Item Bar (Small Card) */}
      <div className="mt-6 p-3.5 bg-[#13161D] border border-white/8 rounded-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-lg object-cover bg-zinc-950 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs text-zinc-400">{item.categoryLabel}</p>
            <h2 className="text-sm sm:text-base font-semibold text-zinc-100 truncate">
              {item.name}
            </h2>
          </div>
        </div>

        <div className="text-right shrink-0">
          <span
            className="text-lg font-semibold text-amber-400 tabular-nums block"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            ₹{item.price}
          </span>
          <span className="text-xs text-zinc-500 line-through tabular-nums">
            ₹{item.originalPrice}
          </span>
        </div>
      </div>

      {/* Direct UID Input Card */}
      <div className="mt-5 bg-[#13161D] border border-white/8 rounded-xl p-6">
        <h1
          className="text-2xl font-bold tracking-tight text-zinc-50"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Enter Free Fire UID
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-zinc-400">
          Apna Free Fire Player UID daalein, uske baad direct UPI QR code open
          hoga.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="ff-uid-input"
              className="block text-xs font-medium text-zinc-300 mb-2"
            >
              Player UID (8–12 digits)
            </label>
            <input
              id="ff-uid-input"
              type="text"
              inputMode="numeric"
              maxLength={12}
              disabled={isBuffering}
              value={uidInput}
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/\D/g, '');
                setUidInput(digitsOnly);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="e.g. 1648293041"
              style={{ fontFamily: 'var(--font-mono)' }}
              className="w-full px-4 py-3 bg-[#0B0D11] border border-white/12 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 text-base tabular-nums disabled:opacity-60"
            />
            {errorMsg && (
              <p className="mt-2 text-xs text-rose-400" role="alert">
                {errorMsg}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isBuffering}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-75 text-zinc-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
          >
            {isBuffering ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing UID & Opening QR...
              </>
            ) : (
              <>
                Continue to Payment (₹{item.price})
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
