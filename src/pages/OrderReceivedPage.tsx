import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { OrderDetails } from '../data/storeData';

interface OrderReceivedPageProps {
  order: OrderDetails;
  onReturnToStore: () => void;
}

export default function OrderReceivedPage({
  order,
  onReturnToStore,
}: OrderReceivedPageProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 pb-20">
      <div className="bg-[#13161D] border border-white/8 rounded-2xl p-6 sm:p-10">
        {/* Confirmation Header */}
        <div className="flex flex-col items-center text-center pb-8 border-b border-white/8">
          <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <p className="text-xs font-medium text-emerald-400">
            Order Received · Queued for Delivery
          </p>
          <h1
            className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50 text-balance"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Order Confirmed
          </h1>
          <p className="mt-2 text-sm text-zinc-400 max-w-md">
            Your order for{' '}
            <span className="text-zinc-200 font-medium">{order.item.name}</span>{' '}
            has been received and is being credited to UID{' '}
            <span
              className="text-zinc-200 tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {order.player.uid}
            </span>
            .
          </p>
        </div>

        {/* Order Receipt Table */}
        <div className="py-6 space-y-3.5 text-sm border-b border-white/8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Order Reference</span>
            <span
              className="text-zinc-100 font-semibold tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {order.orderId}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Purchased Item</span>
            <span className="text-zinc-100 font-medium text-right">
              {order.item.name}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Player UID</span>
            <span
              className="text-zinc-200 font-medium tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {order.player.uid}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Payment Method</span>
            <span className="text-zinc-200">
              UPI ({order.qr.label} · {order.qr.upiId})
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-400">Completed Time</span>
            <span className="text-zinc-200 tabular-nums">
              {order.completedAt}
            </span>
          </div>

          <div className="pt-3 border-t border-white/8 flex items-center justify-between gap-4">
            <span className="text-zinc-300 font-medium">Total Paid</span>
            <span
              className="text-xl font-semibold text-amber-400 tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              ₹{order.item.price}
            </span>
          </div>
        </div>

        {/* Action */}
        <div className="pt-6 flex justify-center">
          <button
            type="button"
            onClick={onReturnToStore}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Store
          </button>
        </div>
      </div>
    </div>
  );
}
