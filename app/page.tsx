import Image from "next/image";
import Link from "next/link";
import { products, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.badge === "인기").slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="text-white relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://postfiles.pstatic.net/MjAyMDAyMjlfMjk3/MDAxNTgyOTc2NzI2NDk4.52IxCuWqjr6aYK-hsV8RE2gP6OeVe6FQwhVPZLhqJAsg.6h8JC1ssprU2Rbw82qwibwucwq1kekTmHM9vRCmvnlog.JPEG.smrf2012/20200119_144355_HDR.jpg?type=w966"
            alt="복길네청과 과일가게"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="text-emerald-300 text-sm font-semibold tracking-widest uppercase mb-3 drop-shadow">
              경기 성남시 중원구 · 신선한 과일 전문점
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg">
              복길네청과 🍎
            </h1>
            <p className="text-gray-100 text-lg md:text-xl leading-relaxed mb-8 drop-shadow">
              매일 새벽 싱싱한 과일을 직접 선별합니다.
              <br />
              제철과일부터 수입과일, 명절 선물세트까지.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:0317510929"
                className="bg-white text-green-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-50 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                📞 031-751-0929
              </a>
              <Link
                href="/products"
                className="border-2 border-white/60 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                🛒 상품 둘러보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Store Info Bar */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="text-2xl">📍</span>
              <div>
                <p className="text-xs text-gray-500 font-medium">주소</p>
                <p className="text-gray-800 font-semibold text-sm">성남시 중원구 성남동 2107</p>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="text-2xl">📞</span>
              <div>
                <p className="text-xs text-gray-500 font-medium">전화주문</p>
                <a href="tel:0317510929" className="text-green-700 font-bold text-sm hover:text-green-800">
                  031-751-0929
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <span className="text-2xl">🕐</span>
              <div>
                <p className="text-xs text-gray-500 font-medium">영업시간</p>
                <p className="text-gray-800 font-semibold text-sm">매일 07:00 ~ 21:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">카테고리</h2>
          <p className="text-gray-500">원하는 카테고리를 선택하세요</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            const gradients: Record<string, string> = {
              green: "from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600",
              blue: "from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600",
              orange: "from-orange-400 to-amber-500 hover:from-orange-500 hover:to-amber-600",
            };
            const gradient = gradients[cat.color] ?? gradients.green;

            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className={`bg-gradient-to-br ${gradient} text-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl active:scale-95 transition-all duration-200 group`}
              >
                <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform duration-200">
                  {cat.emoji}
                </span>
                <h3 className="text-2xl font-extrabold mb-2">{cat.label}</h3>
                <p className="text-sm font-medium opacity-90">{count}가지 상품</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Products */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">인기 상품</h2>
              <p className="text-gray-500">고객이 가장 많이 찾는 과일</p>
            </div>
            <Link
              href="/products"
              className="text-green-600 font-semibold hover:text-green-700 flex items-center gap-1 text-sm"
            >
              전체보기 →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">복길네청과를 선택하는 이유</h2>
          <p className="text-gray-500">신뢰할 수 있는 과일 전문점</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { emoji: "🌅", title: "매일 새벽 입고", desc: "새벽 도매시장에서 직접 선별" },
            { emoji: "✅", title: "엄격한 품질관리", desc: "신선도 검사 후 진열" },
            { emoji: "💰", title: "합리적인 가격", desc: "중간 유통 최소화" },
            { emoji: "🎁", title: "선물세트 전문", desc: "명절·기념일 맞춤 구성" },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <span className="text-4xl mb-3 block">{item.emoji}</span>
              <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            지금 바로 주문하세요 🍎
          </h2>
          <p className="text-green-100 text-lg mb-8">
            전화 한 통으로 신선한 과일을 주문하세요
          </p>
          <a
            href="tel:0317510929"
            className="inline-flex items-center gap-3 bg-white text-green-700 px-10 py-5 rounded-2xl font-extrabold text-xl hover:bg-green-50 active:scale-95 transition-all shadow-xl"
          >
            <span className="text-2xl">📞</span>
            031-751-0929
          </a>
          <p className="text-green-200 text-sm mt-4">매일 오전 7시 ~ 오후 9시 운영</p>
        </div>
      </section>
    </>
  );
}
