import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, CheckCircle2, Truck, Store, QrCode, Banknote, CreditCard } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

function formatTHB(n: number) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(n);
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cart,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [delivery, setDelivery] = useState<'ส่งด่วน / Kerry / Flash' | 'รับเองหน้าร้าน COMSMART'>('ส่งด่วน / Kerry / Flash');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<'โอนเงิน / QR' | 'เก็บเงินปลายทาง' | 'บัตรเครดิต'>('โอนเงิน / QR');
  const [orderDone, setOrderDone] = useState<string | null>(null);

  if (!isOpen) return null;

  const total = cart.reduce((s, i) => s + i.product.salePrice * i.qty, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const ord = `ORD-202612-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderDone(ord);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white text-neutral-900 border-l border-neutral-200 h-full flex flex-col shadow-2xl animate-drawer-in"
      >
        <div className="px-6 py-4 bg-[#1C080D] text-white flex items-center justify-between">
          <h2 className="text-lg font-bold">
            ตะกร้าสินค้า ({cart.reduce((s, i) => s + i.qty, 0)})
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-neutral-50">
          {orderDone ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900">สั่งซื้อสำเร็จ!</h3>
              <p className="text-sm text-neutral-700">
                เลขที่คำสั่งซื้อ: <strong className="font-mono-num text-[#A92743]">{orderDone}</strong>
              </p>
              <p className="text-xs text-neutral-500">
                ทีมงาน COMSMART จะติดต่อกลับเพื่อยืนยันและส่งเลขพัสดุให้ทางเบอร์ {phone || 'ที่แจ้งไว้'} ครับ
              </p>
              <button
                onClick={() => {
                  setOrderDone(null);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl bg-[#A92743] hover:bg-[#70152B] text-white text-sm font-semibold"
              >
                กลับไปเลือกซื้อสินค้าต่อ
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-20 text-center text-neutral-500">
              <p className="text-base font-medium">ยังไม่มีสินค้าในตะกร้า</p>
              <p className="text-xs mt-1">เลือกสินค้าที่ต้องการแล้วกด &quot;ใส่ตะกร้า&quot; ได้เลยครับ</p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map(({ product, qty }) => (
                  <div key={product.id} className="p-3.5 rounded-xl bg-white border border-neutral-200 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-neutral-900 line-clamp-2">{product.name}</div>
                      <div className="text-xs text-[#A92743] font-mono-num font-bold mt-1">
                        {formatTHB(product.salePrice)}
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => onUpdateQty(product.id, qty - 1)}
                          className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-700 hover:bg-neutral-200"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono-num text-sm font-semibold w-6 text-center">{qty}</span>
                        <button
                          onClick={() => onUpdateQty(product.id, qty + 1)}
                          className="w-7 h-7 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-700 hover:bg-neutral-200"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemove(product.id)}
                      className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-4 border-t border-neutral-200 text-sm">
                <h3 className="font-bold text-neutral-900">ข้อมูลการจัดส่ง & ชำระเงิน</h3>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="ชื่อ-นามสกุล ผู้รับ *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 focus:outline-none focus:border-[#A92743]"
                />
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="เบอร์โทรศัพท์ติดต่อ *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 focus:outline-none focus:border-[#A92743]"
                />

                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'ส่งด่วน / Kerry / Flash', icon: Truck },
                      { id: 'รับเองหน้าร้าน COMSMART', icon: Store },
                    ] as const
                  ).map(({ id, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDelivery(id)}
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-medium border ${
                        delivery === id
                          ? 'bg-[#A92743]/10 border-[#A92743] text-[#70152B] font-semibold'
                          : 'bg-white border-neutral-300 text-neutral-600'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {id}
                    </button>
                  ))}
                </div>

                {delivery === 'ส่งด่วน / Kerry / Flash' && (
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="ที่อยู่จัดส่ง *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-300 text-neutral-900 focus:outline-none focus:border-[#A92743]"
                  />
                )}

                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'โอนเงิน / QR', icon: QrCode },
                      { id: 'เก็บเงินปลายทาง', icon: Banknote },
                      { id: 'บัตรเครดิต', icon: CreditCard },
                    ] as const
                  ).map(({ id, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPayment(id)}
                      className={`flex items-center justify-center gap-1 py-2 px-2 rounded-xl text-xs font-medium border ${
                        payment === id
                          ? 'bg-[#A92743]/10 border-[#A92743] text-[#70152B] font-semibold'
                          : 'bg-white border-neutral-300 text-neutral-600'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {id}
                    </button>
                  ))}
                </div>
              </form>
            </>
          )}
        </div>

        {cart.length > 0 && !orderDone && (
          <div className="p-6 border-t border-neutral-200 bg-white space-y-3">
            <div className="flex items-center justify-between text-base font-bold">
              <span className="text-neutral-700">ยอดรวมสุทธิ</span>
              <span className="text-2xl font-mono-num text-[#A92743]">{formatTHB(total)}</span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 rounded-xl bg-[#A92743] hover:bg-[#70152B] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              ยืนยันการสั่งซื้อ ({formatTHB(total)})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
