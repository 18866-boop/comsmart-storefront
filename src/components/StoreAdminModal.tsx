import React, { useState } from 'react';
import { X, Plus, Trash2, Edit3, Eye, EyeOff, Package, ShoppingBag } from 'lucide-react';
import { StoreProduct } from '../types';

interface StoreAdminModalProps {
  isOpen: boolean;
  products: StoreProduct[];
  onClose: () => void;
  onAddProduct: (product: StoreProduct) => void;
  onUpdateProduct: (product: StoreProduct) => void;
  onDeleteProduct: (id: string) => void;
}

const STORE_CATEGORIES: StoreProduct['category'][] = [
  'การ์ดจอ (GPU)',
  'ซีพียู (CPU)',
  'โน้ตบุ๊กมือสอง',
  'แรม & SSD',
  'จอมอนิเตอร์',
  'เมาส์ & เกมมิ่งเกียร์',
];

function formatTHB(n: number) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(n);
}

export const StoreAdminModal: React.FC<StoreAdminModalProps> = ({
  isOpen,
  products,
  onClose,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) => {
  const [editing, setEditing] = useState<StoreProduct | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    sku: '',
    name: '',
    brand: '',
    category: 'การ์ดจอ (GPU)' as StoreProduct['category'],
    condition: 'มือ 2 สภาพ 98%',
    badge: '',
    specs: '',
    warranty: 'ประกันร้าน COMSMART 30 วัน',
    accessories: 'ครบกล่อง',
    normalPrice: 0,
    salePrice: 0,
    inStock: true,
  });

  if (!isOpen) return null;

  const openNew = () => {
    setEditing(null);
    setForm({
      sku: `COM-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      brand: '',
      category: 'การ์ดจอ (GPU)',
      condition: 'มือ 2 สภาพ 98%',
      badge: '',
      specs: '',
      warranty: 'ประกันร้าน COMSMART 30 วัน',
      accessories: 'ครบกล่อง',
      normalPrice: 0,
      salePrice: 0,
      inStock: true,
    });
    setShowForm(true);
  };

  const openEdit = (p: StoreProduct) => {
    setEditing(p);
    setForm({
      sku: p.sku,
      name: p.name,
      brand: p.brand,
      category: p.category,
      condition: p.condition,
      badge: p.badge ?? '',
      specs: p.specs,
      warranty: p.warranty,
      accessories: p.accessories,
      normalPrice: p.normalPrice,
      salePrice: p.salePrice,
      inStock: p.inStock,
    });
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const payload: StoreProduct = {
      id: editing ? editing.id : `st-${Date.now()}`,
      sku: form.sku,
      name: form.name,
      brand: form.brand || 'COMSMART',
      category: form.category,
      condition: form.condition,
      badge: form.badge.trim() || undefined,
      specs: form.specs,
      fullSpecs: editing ? editing.fullSpecs : [form.specs || form.name],
      warranty: form.warranty,
      accessories: form.accessories,
      normalPrice: Number(form.normalPrice) || Number(form.salePrice),
      salePrice: Number(form.salePrice),
      inStock: form.inStock,
    };

    if (editing) {
      onUpdateProduct(payload);
    } else {
      onAddProduct(payload);
    }
    setShowForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl bg-white text-neutral-900 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col animate-modal-in"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#1C080D] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#A92743] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold">จัดการสินค้าหน้าเว็บ (/admin)</h2>
              <p className="text-xs text-[#F2C5CD]">
                เพิ่ม แก้ไข ตั้งราคา และเปิด/ปิดสถานะสินค้าที่แสดงบนหน้าร้าน COMSMART
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openNew}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A92743] hover:bg-[#C43352] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              ลงขายสินค้าใหม่
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4 bg-neutral-50">
          {showForm ? (
            <form
              onSubmit={handleSave}
              className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <h3 className="font-bold text-base text-neutral-900">
                  {editing ? 'แก้ไขสินค้าหน้าร้าน' : 'เพิ่มสินค้าลงหน้าร้าน'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs text-neutral-500 hover:text-neutral-900"
                >
                  กลับไปหน้ารายการ
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    ชื่อสินค้า *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="เช่น ASUS DUAL RTX 4070 SUPER 12GB"
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#A92743]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    หมวดหมู่
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as StoreProduct['category'] })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#A92743]"
                  >
                    {STORE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    ยี่ห้อ (Brand)
                  </label>
                  <input
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="ASUS / Apple / AMD"
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#A92743]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#A92743] mb-1">
                    ราคาขายหน้าเว็บ (บาท) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.salePrice}
                    onChange={(e) => setForm({ ...form, salePrice: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#A92743] font-mono-num font-bold text-[#A92743] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    ราคาปกติ (สำหรับขีดฆ่า)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.normalPrice}
                    onChange={(e) => setForm({ ...form, normalPrice: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 font-mono-num focus:outline-none focus:border-[#A92743]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    สภาพสินค้า
                  </label>
                  <input
                    value={form.condition}
                    onChange={(e) => setForm({ ...form, condition: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    ป้ายโปรโมชัน (ถ้ามี)
                  </label>
                  <input
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="เช่น ยอดนิยม / สภาพนางฟ้า"
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    สเปคย่อ
                  </label>
                  <input
                    value={form.specs}
                    onChange={(e) => setForm({ ...form, specs: e.target.value })}
                    placeholder="เช่น 12GB GDDR6X • สภาพสวยกริ๊บ ครบกล่อง"
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    การรับประกัน
                  </label>
                  <input
                    value={form.warranty}
                    onChange={(e) => setForm({ ...form, warranty: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    อุปกรณ์ที่ได้รับ
                  </label>
                  <input
                    value={form.accessories}
                    onChange={(e) => setForm({ ...form, accessories: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-200 text-neutral-700 text-sm font-medium"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#A92743] hover:bg-[#70152B] text-white text-sm font-bold cursor-pointer"
                >
                  บันทึกขึ้นหน้าร้าน
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-neutral-100 border-b border-neutral-200 text-xs text-neutral-600">
                    <th className="py-3 px-4">สินค้าหน้าร้าน</th>
                    <th className="py-3 px-3">หมวดหมู่</th>
                    <th className="py-3 px-3 text-right">ราคาขาย</th>
                    <th className="py-3 px-3 text-center">สถานะ</th>
                    <th className="py-3 px-4 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-neutral-50">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-neutral-900">{p.name}</div>
                        <div className="text-xs text-neutral-500 font-mono-num">{p.sku}</div>
                      </td>
                      <td className="py-3 px-3 text-xs text-neutral-600">{p.category}</td>
                      <td className="py-3 px-3 text-right font-mono-num font-bold text-[#A92743]">
                        {formatTHB(p.salePrice)}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => onUpdateProduct({ ...p, inStock: !p.inStock })}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                            p.inStock
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-neutral-200 text-neutral-600'
                          }`}
                        >
                          {p.inStock ? (
                            <>
                              <Eye className="w-3 h-3" /> พร้อมขาย
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3" /> ขายแล้ว
                            </>
                          )}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(p)}
                            className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(p.id)}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-neutral-400">
                        <Package className="w-8 h-8 mx-auto mb-1 opacity-40" />
                        ยังไม่มีสินค้าหน้าร้าน
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
