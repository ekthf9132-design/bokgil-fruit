"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { products, categories, Category } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Suspense } from "react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") as Category | null;
  const [activeCategory, setActiveCategory] = useState<Category | "all">(
    categoryParam ?? "all"
  );

  useEffect(() => {
    setActiveCategory(categoryParam ?? "all");
  }, [categoryParam]);

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const activeCategoryInfo = categories.find((c) => c.id === activeCategory);

  const categoryTabColors: Record<string, string> = {
    all: "bg-gray-900 text-white",
    seasonal: "bg-green-600 text-white",
    imported: "bg-sky-600 text-white",
    holiday: "bg-orange-500 text-white",
  };

  const categoryBorderColors: Record<string, string> = {
    all: "border-gray-900 text-gray-900",
    seasonal: "border-green-600 text-green-600",
    imported: "border-sky-600 text-sky-600",
    holiday: "border-orange-500 text-orange-500",
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          {activeCategory === "all" ? "전체 상품" : `${activeCategoryInfo?.label ?? ""}`}
          {activeCategoryInfo && (
            <span className="ml-2">{activeCategoryInfo.emoji}</span>
          )}
        </h1>
        <p className="text-gray-500">
          {activeCategory === "all"
            ? `총 ${products.length}가지 신선한 과일을 만나보세요`
            : `${filtered.length}가지 상품`}
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all border-2 active:scale-95 ${
            activeCategory === "all"
              ? categoryTabColors.all
              : "border-gray-300 text-gray-600 hover:border-gray-900 hover:text-gray-900"
          }`}
        >
          🛒 전체
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all border-2 active:scale-95 ${
              activeCategory === cat.id
                ? categoryTabColors[cat.id]
                : `border-gray-300 text-gray-600 hover:${categoryBorderColors[cat.id]}`
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="text-lg font-medium">해당 카테고리에 상품이 없습니다</p>
        </div>
      )}

      {/* Order CTA */}
      <div className="mt-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-8 md:p-12 text-center text-white">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-3">원하는 과일이 있으신가요?</h2>
        <p className="text-green-100 mb-6 text-lg">
          전화 한 통으로 편리하게 주문하세요. 수량·품종 문의도 환영합니다.
        </p>
        <a
          href="tel:0317510929"
          className="inline-flex items-center gap-3 bg-white text-green-700 px-8 py-4 rounded-2xl font-extrabold text-lg hover:bg-green-50 active:scale-95 transition-all shadow-lg"
        >
          <span>📞</span> 031-751-0929
        </a>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded-xl w-48 mb-4" />
          <div className="h-5 bg-gray-100 rounded-xl w-32 mb-8" />
          <div className="flex gap-2 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 w-24 bg-gray-200 rounded-full" />
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-2xl h-56" />
            ))}
          </div>
        </div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
