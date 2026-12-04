import { useEffect, useMemo, useState } from 'react';
import {
  Cpu,
  Search,
  ShoppingCart,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Flame,
  X,
  Plus,
  Phone,
  MapPin,
  Tag,
  Settings,
} from 'lucide-react';
import { STORE_PRODUCTS } from './data/catalog';
import { CartItem, StoreCategory, StoreProduct } from './types';
import { CartDrawer } from './components/CartDrawer';
import { StoreAdminModal } from './components/StoreAdminModal';

const STORAGE_KEY = 'comsmart_storefront_products_v1';

const CATEGORIES: StoreCategory[] = [
  'ทั้งหมด',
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

export function App() {
  const [products, setProducts] = useState<StoreProduct[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StoreProduct[]) : STORE_PRODUCTS;
    } catch {
      return STORE_PRODUCTS;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<StoreCategory>('ทั้งหมด');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<StoreProduct | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = selectedCategory === 'ทั้งหมด' || p.category === selectedCategory;
      const hay = `${p.name} ${p.brand} ${p.category} ${p.specs} ${p.sku}`.toLowerCase();
      return matchCat && (!q || hay.includes(q));
    });
  }, [products, selectedCategory, search]);

  const addToCart = (product: StoreProduct) => {
    if (!product.inStock) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const totalCartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#F7F7F8] text-neutral-900 flex flex-col">
      {/* Top Crimson Promo Strip */}
      <div className="bg-gradient-to-r from-[#70152B] via-[#A92743] to-[#70152B] text-white text-xs font-medium py-2 px-4 text-center">
        COMSMART — สินค้าคอมพิวเตอร์มือสองสภาพนางฟ้า เทสผ่าน 100% ทุกชิ้น • ส่งด่วนทั่วไทย / นัดรับหน้าร้านได้ทุกวัน
      </div>

      {/* Main Black & White Header */}
      <header className="sticky top-0 z-30 bg-[#140509]/95 backdrop-blur-md border-b border-[#400D18] text-white shadow-lg shadow-black/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => setSelectedCategory('ทั้งหมด')}
            className="flex items-center gap-3 text-left cursor-pointer shrink-0"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#A92743] to-[#70152B] flex items-center justify-center shadow-lg shadow-[#A92743]/40 border border-[#D9687D]/30">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-xl tracking-tight text-white">
                COM<span className="text-[#D9687D]">SMART</span>
              </div>
              <div className="text-[11px] text-[#F2C5CD]/80 hidden sm:block">
                ร้านคอมพิวเตอร์มือสองครบวงจร
              </div>
            </div>
          </button>

          {/* Crisp White Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <Search className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาสินค้า, การ์ดจอ RTX, Ryzen, MacBook, จอ..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white text-neutral-900 text-sm placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#A92743]"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setAdminOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[#F2C5CD] text-xs font-semibold transition-colors cursor-pointer"
              title="จัดการสินค้าหน้าเว็บ (/admin)"
            >
              <Settings className="w-4 h-4" />
              จัดการหน้าร้าน
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#A92743] hover:bg-[#70152B] text-white text-sm font-bold transition-colors cursor-pointer shadow-md shadow-[#A92743]/30"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">ตะกร้าสินค้า</span>
              {totalCartCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-white text-[#A92743] text-xs font-mono-num font-bold">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category Nav Bar */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center gap-1.5 overflow-x-auto pb-3">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#1C080D] font-bold shadow-sm'
                    : 'bg-white/10 text-neutral-200 hover:text-white hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-7 space-y-8">
        {/* Crimson Eclipse Hero Banner */}
        {selectedCategory === 'ทั้งหมด' && !search && (
          <section className="crimson-hero-bg relative overflow-hidden rounded-3xl border border-[#70152B]/60 p-8 sm:p-12 text-white shadow-2xl shadow-[#400D18]/20 animate-fade-up">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#A92743]/30 border border-[#D9687D]/40 text-[#F2C5CD] text-xs font-semibold">
                <Flame className="w-3.5 h-3.5 text-[#D9687D]" />
                COMSMART • สินค้าคอมพิวเตอร์มือสองคัดเกรด 2026
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                COM<span className="text-[#D9687D]">SMART</span> ศูนย์รวมคอมมือสอง
                <br />
                <span className="text-[#F2C5CD] text-2xl sm:text-3xl font-semibold">
                  สภาพนางฟ้า ราคาคุ้มค่าทุกชิ้น
                </span>
              </h1>
              <p className="text-sm sm:text-base text-neutral-300">
                คัดเฉพาะอุปกรณ์คอมพิวเตอร์และการ์ดจอมือสองคุณภาพดี ผ่านการเทส 100% ทุกชิ้น มีประกันศูนย์และประกันร้านชัดเจน พร้อมจัดส่งด่วนทั่วประเทศ
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setSelectedCategory('การ์ดจอ (GPU)')}
                  className="px-6 py-3 rounded-xl bg-[#A92743] hover:bg-[#70152B] text-white font-bold text-sm transition-colors cursor-pointer shadow-lg shadow-[#A92743]/30"
                >
                  ดูการ์ดจอมือสอง
                </button>
                <button
                  onClick={() => setSelectedCategory('โน้ตบุ๊กมือสอง')}
                  className="px-6 py-3 rounded-xl bg-white text-[#1C080D] hover:bg-[#F2C5CD] font-bold text-sm transition-colors cursor-pointer"
                >
                  ดูโน้ตบุ๊กมือสอง
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Crisp White Trust Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: CheckCircle2, title: 'เทสผ่าน 100% ทุกชิ้น', sub: 'ตรวจเช็คอย่างละเอียดก่อนส่ง' },
            { icon: ShieldCheck, title: 'มีประกันชัดเจน', sub: 'ประกันศูนย์ไทย & ประกันร้าน 30 วัน' },
            { icon: Truck, title: 'ส่งด่วนทั่วไทย', sub: 'แพ็คกันกระแทกอย่างดี มีเก็บปลายทาง' },
            { icon: Tag, title: 'ราคาคุ้มค่าที่สุด', sub: 'สินค้าคัดสภาพสวย ตรงปกทุกชิ้น' },
          ].map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="p-4 rounded-2xl bg-white border border-neutral-200 shadow-xs flex items-center gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[#A92743]/10 border border-[#A92743]/20 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#A92743]" />
              </div>
              <div>
                <div className="text-sm font-bold text-neutral-900">{title}</div>
                <div className="text-xs text-neutral-500">{sub}</div>
              </div>
            </div>
          ))}
        </section>

        {/* White & Red Product Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2.5">
              <span className="w-1.5 h-6 rounded-full bg-[#A92743] inline-block" />
              {selectedCategory === 'ทั้งหมด' ? 'สินค้าทั้งหมดในร้าน' : selectedCategory}
              <span className="text-sm font-normal text-neutral-500">
                ({filteredProducts.length} รายการ)
              </span>
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center text-neutral-500 bg-white border border-neutral-200 rounded-2xl">
              ไม่พบสินค้าที่ค้นหา ลองพิมพ์คำอื่นดูนะครับ
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
              {filteredProducts.map((p) => {
                const discountPct =
                  p.normalPrice > p.salePrice
                    ? Math.round(((p.normalPrice - p.salePrice) / p.normalPrice) * 100)
                    : 0;
                return (
                  <div
                    key={p.id}
                    onClick={() => setDetailProduct(p)}
                    className={`group bg-white border border-neutral-200 hover:border-[#A92743] rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#400D18]/10 cursor-pointer animate-fade-up ${
                      !p.inStock ? 'opacity-60' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] px-2.5 py-0.5 rounded-md bg-neutral-100 text-neutral-700 font-medium">
                          {p.category}
                        </span>
                        {!p.inStock ? (
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-neutral-800 text-white font-semibold">
                            ขายแล้ว
                          </span>
                        ) : p.badge ? (
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#A92743] text-white font-semibold">
                            {p.badge}
                          </span>
                        ) : (
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                            {p.condition}
                          </span>
                        )}
                      </div>

                      <div className="h-32 rounded-xl bg-gradient-to-br from-[#1C080D] to-[#400D18] flex flex-col items-center justify-center p-3 text-center">
                        <Cpu className="w-10 h-10 text-[#F2C5CD] mb-1.5 group-hover:scale-110 transition-transform" />
                        <span className="text-[11px] font-mono-num text-[#D9687D]">
                          {p.brand} • {p.sku}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-sm text-neutral-900 line-clamp-2 group-hover:text-[#A92743] transition-colors">
                          {p.name}
                        </h3>
                        <p className="text-xs text-neutral-500 line-clamp-2 mt-1">{p.specs}</p>
                        <div className="text-[11px] text-emerald-700 font-medium mt-1.5 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                          <span className="truncate">{p.warranty}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-neutral-100 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <div>
                          {p.normalPrice > p.salePrice && (
                            <div className="text-xs text-neutral-400 line-through font-mono-num">
                              {formatTHB(p.normalPrice)}
                            </div>
                          )}
                          <div className="text-xl font-bold font-mono-num text-[#A92743]">
                            {formatTHB(p.salePrice)}
                          </div>
                        </div>
                        {discountPct > 0 && (
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#F2C5CD]/50 text-[#70152B]">
                            -{discountPct}%
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={!p.inStock}
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(p);
                        }}
                        className="w-full py-2.5 rounded-xl bg-[#1C080D] hover:bg-[#A92743] disabled:bg-neutral-300 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                        {p.inStock ? 'ใส่ตะกร้า' : 'สินค้าหมดแล้ว'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#140509] text-white border-t border-[#400D18] mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-bold text-lg text-white">
              COM<span className="text-[#D9687D]">SMART</span>
            </div>
            <p className="text-xs text-neutral-400 mt-1.5">
              ศูนย์รวมคอมพิวเตอร์มือสองสภาพนางฟ้า การ์ดจอ ซีพียู โน้ตบุ๊ก จอมอนิเตอร์ และอุปกรณ์เกมมิ่งเกียร์
            </p>
          </div>
          <div className="space-y-1.5 text-xs text-neutral-300">
            <div className="font-semibold text-white text-sm">ติดต่อร้าน COMSMART</div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#D9687D]" /> โทร: 08x-xxx-xxxx (เปิดบริการทุกวัน 10:00 - 20:00)
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D9687D]" /> นัดรับหน้าร้าน / ส่งด่วน Lalamove & Kerry ทั่วไทย
            </div>
          </div>
          <div className="text-xs text-neutral-400 md:text-right flex flex-col justify-between items-start md:items-end gap-2">
            <button
              onClick={() => setAdminOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F2C5CD] text-xs font-medium cursor-pointer"
            >
              จัดการสินค้าหน้าร้าน (/admin)
            </button>
            <span>© 2026 COMSMART Computer Store. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setDetailProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white text-neutral-900 border border-neutral-200 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col animate-modal-in"
          >
            <div className="px-6 py-4 bg-[#1C080D] text-white flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-0.5 rounded bg-[#A92743] text-white font-semibold">
                    {detailProduct.category}
                  </span>
                  <span className="text-xs text-[#F2C5CD]">{detailProduct.condition}</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1.5">{detailProduct.name}</h3>
              </div>
              <button
                onClick={() => setDetailProduct(null)}
                className="p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto text-sm">
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-between">
                <div>
                  <div className="text-xs text-neutral-500">ราคาพิเศษหน้าร้าน</div>
                  <div className="text-3xl font-bold font-mono-num text-[#A92743]">
                    {formatTHB(detailProduct.salePrice)}
                  </div>
                </div>
                {detailProduct.normalPrice > detailProduct.salePrice && (
                  <div className="text-right">
                    <div className="text-xs text-neutral-400">ราคาปกติ</div>
                    <div className="text-base line-through text-neutral-400 font-mono-num">
                      {formatTHB(detailProduct.normalPrice)}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                  รายละเอียดสเปค
                </h4>
                <ul className="space-y-1.5 bg-neutral-50 border border-neutral-200 rounded-xl p-4">
                  {detailProduct.fullSpecs.map((line, i) => (
                    <li key={i} className="text-neutral-800 flex items-start gap-2">
                      <span className="text-[#A92743] font-bold">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200">
                  <div className="text-neutral-500">การรับประกัน</div>
                  <div className="text-emerald-700 font-semibold mt-0.5">{detailProduct.warranty}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200">
                  <div className="text-neutral-500">อุปกรณ์ที่ได้รับ</div>
                  <div className="text-neutral-900 mt-0.5">{detailProduct.accessories}</div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex justify-end gap-2">
              <button
                onClick={() => setDetailProduct(null)}
                className="px-4 py-2.5 rounded-xl bg-neutral-200 text-neutral-700 text-sm font-medium"
              >
                ปิด
              </button>
              <button
                disabled={!detailProduct.inStock}
                onClick={() => {
                  addToCart(detailProduct);
                  setDetailProduct(null);
                  setCartOpen(true);
                }}
                className="px-6 py-2.5 rounded-xl bg-[#A92743] hover:bg-[#70152B] disabled:bg-neutral-300 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                {detailProduct.inStock ? 'สั่งซื้อ / ใส่ตะกร้า' : 'สินค้าหมดแล้ว'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={(id, qty) => {
          if (qty <= 0) {
            setCart((prev) => prev.filter((i) => i.product.id !== id));
          } else {
            setCart((prev) =>
              prev.map((i) => (i.product.id === id ? { ...i, qty } : i))
            );
          }
        }}
        onRemove={(id) => setCart((prev) => prev.filter((i) => i.product.id !== id))}
        onClearCart={() => setCart([])}
      />

      {/* Storefront Admin (/admin) Modal */}
      <StoreAdminModal
        isOpen={adminOpen}
        products={products}
        onClose={() => setAdminOpen(false)}
        onAddProduct={(p) => setProducts((prev) => [p, ...prev])}
        onUpdateProduct={(updated) =>
          setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
        }
        onDeleteProduct={(id) =>
          setProducts((prev) => prev.filter((p) => p.id !== id))
        }
      />
    </div>
  );
}

export default App;
