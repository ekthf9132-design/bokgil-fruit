"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🍎</span>
            <div>
              <p className="text-lg font-bold text-green-700 leading-tight">복길네청과</p>
              <p className="text-xs text-gray-500 leading-tight">신선한 과일 전문점</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
              홈
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
              상품보기
            </Link>
            <Link href="/products?category=seasonal" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
              제철과일
            </Link>
            <Link href="/products?category=imported" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
              수입과일
            </Link>
            <Link href="/products?category=holiday" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
              명절과일
            </Link>
            <a
              href="tel:0317510929"
              className="bg-green-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <span>📞</span> 전화주문
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴 열기"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-1">
            <Link
              href="/"
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              🏠 홈
            </Link>
            <Link
              href="/products"
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              🛒 전체 상품
            </Link>
            <Link
              href="/products?category=seasonal"
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              🌱 제철과일
            </Link>
            <Link
              href="/products?category=imported"
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              ✈️ 수입과일
            </Link>
            <Link
              href="/products?category=holiday"
              className="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              🎁 명절과일
            </Link>
            <div className="pt-2 px-4">
              <a
                href="tel:0317510929"
                className="block bg-green-600 text-white text-center px-4 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                📞 031-751-0929 전화주문
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
