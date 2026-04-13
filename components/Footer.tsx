export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🍎</span>
              <div>
                <p className="text-white text-lg font-bold">복길네청과</p>
                <p className="text-gray-400 text-sm">신선한 과일 전문점</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              매일 새벽 신선한 과일을 직접 선별하여
              최상의 품질을 제공합니다.
            </p>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">가게 정보</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span className="text-gray-400">경기 성남시 중원구 성남동 2107</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:0317510929" className="text-gray-400 hover:text-white transition-colors">
                  031-751-0929
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>🕐</span>
                <span className="text-gray-400">매일 오전 7시 ~ 오후 9시</span>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">상품 카테고리</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/products?category=seasonal" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span>🌱</span> 제철과일
                </a>
              </li>
              <li>
                <a href="/products?category=imported" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span>✈️</span> 수입과일
                </a>
              </li>
              <li>
                <a href="/products?category=holiday" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span>🎁</span> 명절과일 선물세트
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <a
                href="tel:0317510929"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-green-500 transition-colors text-sm"
              >
                📞 전화로 주문하기
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
          © 2024 복길네청과. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
