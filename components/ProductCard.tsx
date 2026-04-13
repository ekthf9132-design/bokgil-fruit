"use client";

import Image from "next/image";
import { Product } from "@/lib/products";

const badgeColors: Record<string, string> = {
  인기: "bg-red-100 text-red-700",
  제철: "bg-green-100 text-green-700",
  프리미엄: "bg-purple-100 text-purple-700",
  베스트: "bg-orange-100 text-orange-700",
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleOrder = () => {
    window.location.href = "tel:0317510929";
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden border border-gray-100 cursor-pointer group"
      onClick={handleOrder}
    >
      {/* Fruit Image */}
      <div className="relative h-40 overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.badge && (
          <span
            className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm ${badgeColors[product.badge] ?? "bg-gray-100 text-gray-700"}`}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-base mb-1">{product.name}</h3>
        <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-2">{product.description}</p>

        <button
          className="w-full bg-green-600 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-green-700 active:scale-95 transition-all duration-150 flex items-center justify-center gap-2"
          onClick={(e) => {
            e.stopPropagation();
            handleOrder();
          }}
        >
          <span>📞</span> 전화로 주문하기
        </button>
      </div>
    </div>
  );
}
