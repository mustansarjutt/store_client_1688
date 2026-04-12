import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const { t, i18n } = useTranslation();
  
  const [imgSrc, setImgSrc] = useState(
    product.images?.find((img) => img.isPrimary)?.url ||
    "https://via.placeholder.com/300x300?text=No+Image"
  );

  const isArabic = i18n.language === "ar";
  const productName = isArabic ? product.nameAr : product.nameEn;
  const startingPrice = product.variants?.[0]?.price || 0;

  const formattedPrice = new Intl.NumberFormat(isArabic ? "ar-EG" : "en-EG", {
    maximumFractionDigits: 2,
  }).format(startingPrice);

  const navigate = useNavigate();

  return (
    <div
      className="group flex h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gray-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
      onClick={() => navigate(`/product/${product.slug}`)}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        <img
          src={imgSrc}
          alt={productName}
          onError={() => setImgSrc("https://via.placeholder.com/300x300?text=No+Image")}
          loading="lazy"
          className="h-full w-full object-cover mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/2" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 
          className="mb-1.5 text-sm font-medium text-gray-600 line-clamp-2 transition-colors duration-200 group-hover:text-gray-900"
          title={productName}
        >
          {productName}
        </h3>
        <div className="mt-auto pt-2 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="mb-0.5 text-[11px] font-medium uppercase tracking-wider text-gray-400">
              {t("productDetail.startingAt", "Starting at")}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold tracking-tight text-gray-900">
                {formattedPrice}
              </span>
              <span className="text-xs font-semibold text-gray-500">
                EGP
              </span>
            </div>
          </div>
        </div>
        <button
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-orange-500 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-orange-500/20 active:scale-[0.98]"
          onClick={() => console.log("Add to cart clicked:", product.id)}
          aria-label={`${t("productDetail.addToCart")} ${productName}`}
        >
          <svg
            className="h-4 w-4" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {t("productDetail.addToCart", "Add to Cart")}
        </button>
      </div>
    </div>
  );
}