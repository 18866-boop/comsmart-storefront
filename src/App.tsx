import { useMemo, useState } from 'react';
import {
  Cpu,
  Search,
  ShoppingCart,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Wrench,
  Flame,
  X,
  Plus,
  Phone,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { STORE_PRODUCTS } from './data/catalog';
import { CartItem, StoreCategory, StoreProduct } from './types';
import { PCBuilder } from './components/PCBuilder';
import { CartDrawer } from './components/CartDrawer';

const CATEGORIES: StoreCategory[] = [
  'ทั้งหมด',
  'เซ็ตคอมประกอบ',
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
  const [view, setView] = useState<'shop' | 'builder'>('shop');
  const [selectedCategory, setSelectedCategory] = useState<StoreCategory>('ทั้งหมด');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<StoreProduct | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STORE_PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'ทั้งหมด' || p.category === selectedCategory;
      const hay = `${p.name} ${p.brand} ${p.category} ${p.specs} ${p.sku}`.toLowerCase();
      return matchCat && (!q || hay.includes(q));
    });
  }, [selectedCategory, search]);

  const addToCart = (product: StoreProduct) => {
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

  const addBundleToCart = (items: StoreProduct[]) => {
    items.forEach((item) => addToCart(item));
    setCartOpen(true);
  };

  const totalCartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      {/* Top Promo Strip */}
      <div className="bg-red-600 text-white text-xs font-medium py-1.5 px-4 text-center">
        COMSMART — คอมพิวเตอร์มือสองสภาพนางฟ้า เทสผ่าน 100% ทุกชิ้น • ส่งด่วนทั่วไทย / นัดรับหน้าร้านได้ทุกวัน
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-30 bg-black/95 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => {
              setView('shop');
              setSelectedCategory('ทั้งหมด');
            }}
            className="flex items-center gap-3 text-left cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center shadow-lg shadow-red-600/30">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-xl tracking-tight text-white">
                COM<span className="text-red-500">SMART</span>
              </div>
              <div className="text-[11px] text-neutral-400 hidden sm:block">
                ร้านคอมพิวเตอร์ครบวงจร
              </div>
            </div>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (view !== 'shop') setView('shop');
              }}
              placeholder="ค้นหาสินค้า, การ์ดจอ RTX, Ryzen, MacBook, จอ..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-neutral-900 border border-neutral-700 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setView(view === 'builder' ? 'shop' : 'builder')}
              className={`hidden md:flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                view === 'builder'
                  ? 'bg-red-600 border-red-500 text-white'
                  : 'bg-neutral-900 border-neutral-700 text-white hover:border-red-500'
              }`}
            >
              <Wrench className="w-4 h-4 text-red-400" />
              จัดสเปคคอม
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">ตะกร้า</span>
              {totalCartCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-white text-red-600 text-xs font-mono-num font-bold">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Category Nav Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1.5 overflow-x-auto pb-3">
          {CATEGORIES.map((cat) => {
            const active = view === 'shop' && selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setView('shop');
                  setSelectedCategory(cat);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-red-600 text-white'
                    : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <button
            onClick={() => setView('builder')}
            className={`md:hidden px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
              view === 'builder'
                ? 'bg-red-600 text-white'
                : 'bg-neutral-900 text-red-400'
            }`}
          >
            จัดสเปคคอม
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-8">
        {view === 'builder' ? (
          <PCBuilder products={STORE_PRODUCTS} onAddBundleToCart={addBundleToCart} />
        ) : (
          <>
            {/* Hero Banner */}
            {selectedCategory === 'ทั้งหมด' && !search && (
              <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-black via-neutral-900 to-red-950/60 border border-neutral-800 p-8 sm:p-12">
                <div className="max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-300 text-xs font-semibold">
                    <Flame className="w-3.5 h-3.5 text-red-500" />
                    โปรโมชันคอมพิวเตอร์มือสองคัดเกรด 2026
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                    COM<span className="text-red-500">SMART</span> ศูนย์รวมคอมมือสอง
                    <br />
                    <span className="text-neutral-300 text-2xl sm:text-3xl font-semibold">
                      สภาพนางฟ้า คุ้มค่าทุกสเปค
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-neutral-400">
                    คัดเฉพาะสินค้าคุณภาพดี ผ่านการเทส 100% ทุกชิ้น มีประกันศูนย์และประกันร้านชัดเจน พร้อมบริการจัดสเปคคอมตามงบ
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => setSelectedCategory('เซ็ตคอมประกอบ')}
                      className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition-colors cursor-pointer"
                    >
                      ดูเซ็ตคอมประกอบยอดนิยม
                    </button>
                    <button
                      onClick={() => setView('builder')}
                      className="px-6 py-3 rounded-xl bg-white text-black hover:bg-neutral-200 font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-red-600" />
                      จัดสเปคคอมด้วยตัวเอง
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Trust Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { icon: CheckCircle2, title: 'เทสผ่าน 100% ทุกชิ้น', sub: 'ตรวจเช็คอย่างละเอียดก่อนส่ง' },
                { icon: ShieldCheck, title: 'มีประกันชัดเจน', sub: 'ประกันศูนย์ไทย & ประกันร้าน 30 วัน' },
                { icon: Truck, title: 'ส่งด่วนทั่วไทย', sub: 'แพ็คกันกระแทกอย่างดี มีเก็บปลายทาง' },
                { icon: Wrench, title: 'ปรึกษาจัดสเปคฟรี', sub: 'แนะนำสเปคตามงบและเกมที่เล่น' },
              ].map(({ icon: Icon, title, sub }) => (
                <div
                  key={title}
                  className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{title}</div>
                    <div className="text-xs text-neutral-400">{sub}</div>
                  </div>
                </div>
              ))}
            </section>

            {/* Product Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-6 rounded-full bg-red-600 inline-block" />
                  {selectedCategory === 'ทั้งหมด' ? 'สินค้าแนะนำทั้งหมด' : selectedCategory}
                  <span className="text-sm font-normal text-neutral-400">
                    ({filteredProducts.length} รายการ)
                  </span>
                </h2>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-16 text-center text-neutral-500 bg-neutral-900/50 border border-neutral-800 rounded-2xl">
                  ไม่พบสินค้าที่ค้นหา ลองพิมพ์คำอื่นดูนะครับ
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProducts.map((p) => {
                    const discountPct = Math.round(
                      ((p.normalPrice - p.salePrice) / p.normalPrice) * 100
                    );
                    return (
                      <div
                        key={p.id}
                        onClick={() => setDetailProduct(p)}
                        className="group bg-neutral-900 border border-neutral-800 hover:border-red-500/70 rounded-2xl p-4 flex flex-col justify-between transition-all cursor-pointer"
                      >
                        <div className="space-y-3">
                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] px-2.5 py-0.5 rounded-md bg-neutral-800 text-neutral-300 border border-neutral-700">
                              {p.category}
                            </span>
                            {p.badge ? (
                              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-red-600 text-white font-semibold">
                                {p.badge}
                              </span>
                            ) : (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                {p.condition}
                              </span>
                            )}
                          </div>

                          {/* Product Icon / Visual Box */}
                          <div className="h-32 rounded-xl bg-gradient-to-br from-black to-neutral-800/70 border border-neutral-800 flex flex-col items-center justify-center p-3 text-center group-hover:border-red-500/30 transition-colors">
                            <Cpu className="w-10 h-10 text-red-500/80 mb-1.5 group-hover:scale-110 transition-transform" />
                            <span className="text-[11px] font-mono-num text-neutral-400">
                              {p.brand} • {p.sku}
                            </span>
                          </div>

                          {/* Title & Specs */}
                          <div>
                            <h3 className="font-bold text-sm text-white line-clamp-2 group-hover:text-red-400 transition-colors">
                              {p.name}
                            </h3>
                            <p className="text-xs text-neutral-400 line-clamp-2 mt-1">{p.specs}</p>
                            <div className="text-[11px] text-emerald-400 mt-1.5 flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{p.warranty}</span>
                            </div>
                          </div>
                        </div>

                        {/* Price & Add to Cart */}
                        <div className="pt-4 mt-4 border-t border-neutral-800 space-y-3">
                          <div className="flex items-baseline justify-between">
                            <div>
                              {p.normalPrice > p.salePrice && (
                                <div className="text-xs text-neutral-500 line-through font-mono-num">
                                  {formatTHB(p.normalPrice)}
                                </div>
                              )}
                              <div className="text-xl font-bold font-mono-num text-red-500">
                                {formatTHB(p.salePrice)}
                              </div>
                            </div>
                            {discountPct > 0 && (
                              <span className="text-xs font-bold px-2 py-0.5 rounded bg-red-600/20 text-red-300 border border-red-500/30">
                                -{discountPct}%
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(p);
                            }}
                            className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            ใส่ตะกร้า
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 bg-black mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="font-bold text-lg text-white">
              COM<span className="text-red-500">SMART</span>
            </div>
            <p className="text-xs text-neutral-400 mt-1.5">
              ศูนย์รวมคอมพิวเตอร์มือสองสภาพนางฟ้า การ์ดจอ ซีพียู โน้ตบุ๊ก และบริการจัดสเปคคอมครบวงจร
            </p>
          </div>
          <div className="space-y-1.5 text-xs text-neutral-400">
            <div className="font-semibold text-white text-sm">ติดต่อร้าน COMSMART</div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-red-500" /> โทร: 08x-xxx-xxxx (เปิดบริการทุกวัน 10:00 - 20:00)
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-500" /> นัดรับหน้าร้าน / ส่งด่วน Lalamove & Kerry ทั่วไทย
            </div>
          </div>
          <div className="text-xs text-neutral-500 md:text-right flex flex-col justify-end">
            © 2026 COMSMART Computer Store. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setDetailProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-neutral-900 border border-neutral-700 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-neutral-800 bg-black flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded bg-red-600 text-white font-semibold">
                    {detailProduct.category}
                  </span>
                  <span className="text-xs text-emerald-400">{detailProduct.condition}</span>
                </div>
                <h3 className="text-lg font-bold text-white mt-1.5">{detailProduct.name}</h3>
              </div>
              <button
                onClick={() => setDetailProduct(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto text-sm">
              <div className="p-4 rounded-xl bg-black/70 border border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-neutral-400">ราคาพิเศษหน้าร้าน</div>
                  <div className="text-3xl font-bold font-mono-num text-red-500">
                    {formatTHB(detailProduct.salePrice)}
                  </div>
                </div>
                {detailProduct.normalPrice > detailProduct.salePrice && (
                  <div className="text-right">
                    <div className="text-xs text-neutral-500">ราคาปกติ</div>
                    <div className="text-base line-through text-neutral-400 font-mono-num">
                      {formatTHB(detailProduct.normalPrice)}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                  รายละเอียดสเปค
                </h4>
                <ul className="space-y-1.5 bg-black/50 border border-neutral-800 rounded-xl p-4">
                  {detailProduct.fullSpecs.map((line, i) => (
                    <li key={i} className="text-neutral-200 flex items-start gap-2">
                      <span className="text-red-500">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-black/50 border border-neutral-800">
                  <div className="text-neutral-400">การรับประกัน</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">{detailProduct.warranty}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-black/50 border border-neutral-800">
                  <div className="text-neutral-400">อุปกรณ์ที่ได้รับ</div>
                  <div className="text-white mt-0.5">{detailProduct.accessories}</div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-neutral-800 bg-black flex justify-end gap-2">
              <button
                onClick={() => setDetailProduct(null)}
                className="px-4 py-2.5 rounded-xl bg-neutral-800 text-neutral-300 text-sm"
              >
                ปิด
              </button>
              <button
                onClick={() => {
                  addToCart(detailProduct);
                  setDetailProduct(null);
                  setCartOpen(true);
                }}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                สั่งซื้อ / ใส่ตะกร้า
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
    </div>
  );
}

export default App;
