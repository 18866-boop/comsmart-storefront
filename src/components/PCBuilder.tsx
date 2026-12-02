import React, { useState } from 'react';
import { Cpu, Monitor, HardDrive, MemoryStick, CircuitBoard, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { StoreProduct } from '../types';

interface PCBuilderProps {
  products: StoreProduct[];
  onAddBundleToCart: (items: StoreProduct[]) => void;
}

const SLOTS: {
  key: string;
  label: string;
  icon: React.ElementType;
  categories: StoreProduct['category'][];
}[] = [
  { key: 'cpu', label: '1. ซีพียู (CPU)', icon: Cpu, categories: ['ซีพียู (CPU)'] },
  { key: 'gpu', label: '2. การ์ดจอ (GPU)', icon: CircuitBoard, categories: ['การ์ดจอ (GPU)'] },
  { key: 'ram_ssd', label: '3. แรม / SSD', icon: MemoryStick, categories: ['แรม & SSD'] },
  { key: 'monitor', label: '4. จอมอนิเตอร์ (ถ้าต้องการ)', icon: Monitor, categories: ['จอมอนิเตอร์'] },
  { key: 'gear', label: '5. เมาส์ / เกมมิ่งเกียร์', icon: HardDrive, categories: ['เมาส์ & เกมมิ่งเกียร์'] },
];

function formatTHB(n: number) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(n);
}

export const PCBuilder: React.FC<PCBuilderProps> = ({ products, onAddBundleToCart }) => {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [added, setAdded] = useState(false);

  const selectedProducts = Object.values(selected)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is StoreProduct => Boolean(p));

  const total = selectedProducts.reduce((s, p) => s + p.salePrice, 0);

  const handleAddBundle = () => {
    if (selectedProducts.length === 0) return;
    onAddBundleToCart(selectedProducts);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-red-500">
            PC SPEC BUILDER
          </span>
          <h2 className="text-2xl font-bold text-white mt-0.5">จัดสเปคคอมพิวเตอร์ด้วยตัวเอง</h2>
          <p className="text-sm text-neutral-400">
            เลือกอุปกรณ์มือสองสภาพนางฟ้าจากร้าน COMSMART คำนวณราคาทันที พร้อมประกอบและเทสให้ฟรี
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-neutral-400">ยอดรวมสเปคที่เลือก ({selectedProducts.length} ชิ้น)</div>
          <div className="text-3xl font-bold font-mono-num text-red-500">{formatTHB(total)}</div>
        </div>
      </div>

      <div className="space-y-3">
        {SLOTS.map(({ key, label, icon: Icon, categories }) => {
          const options = products.filter((p) => categories.includes(p.category));
          const currentId = selected[key] || '';
          const currentProd = options.find((o) => o.id === currentId);

          return (
            <div
              key={key}
              className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-xl bg-black/70 border border-neutral-800"
            >
              <div className="flex items-center gap-3 min-w-[220px]">
                <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{label}</div>
                  {currentProd && (
                    <div className="text-xs text-emerald-400 font-mono-num">
                      {formatTHB(currentProd.salePrice)}
                    </div>
                  )}
                </div>
              </div>

              <select
                value={currentId}
                onChange={(e) => setSelected((prev) => ({ ...prev, [key]: e.target.value }))}
                className="flex-1 px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-sm text-white focus:outline-none focus:border-red-500"
              >
                <option value="">-- ยังไม่ได้เลือก --</option>
                {options.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name} — {formatTHB(opt.salePrice)} ({opt.condition})
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        {Object.keys(selected).length > 0 && (
          <button
            type="button"
            onClick={() => setSelected({})}
            className="px-4 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-sm text-neutral-300"
          >
            ล้างสเปค
          </button>
        )}
        <button
          type="button"
          disabled={selectedProducts.length === 0}
          onClick={handleAddBundle}
          className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-white font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          {added ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              เพิ่มลงตะกร้าแล้ว!
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              หยิบใส่ตะกร้าทั้งชุด ({formatTHB(total)})
            </>
          )}
        </button>
      </div>
    </div>
  );
};
