import { useEffect } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { PlayerProfile, StoreItem } from '../data/storeData';

interface PaymentPageProps {
  item: StoreItem;
  player: PlayerProfile;
  onBack: () => void;
  onCompleteOrder: (qrUsed: any) => void;
}

export default function PaymentPage({ item, player, onBack }: PaymentPageProps) {
  useEffect(() => {
    const orderId = 'ORD' + Date.now();
    fetch('/api/pay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: item.price,
        orderId,
        mobile: '9999999999',
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data?.data?.paymentLink) {
          window.location.href = data.data.paymentLink;
        }
      });
  }, [item.price]);

  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <Loader2 className="w-10 h-10 animate-spin text-amber-400 mx-auto" />
      <h1 className="mt-4 text-xl font-bold text-zinc-50">
        Redirecting to Payment...
      </h1>
      <p className="mt-2 text-sm text-zinc-400">
        Pay ₹{item.price} for {item.name}
      </p>
    </div>
  );
}