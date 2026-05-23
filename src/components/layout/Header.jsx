import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../common/LanguageSwitcher";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery } from "../../features/search-bar/searchBarSlice";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const cartItemNumbers = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatch(setQuery(searchQuery));
    }, 450);

    return () => clearTimeout(timeout);
  }, [searchQuery, dispatch]);

  return (
    <header className="bg-white font-sans w-full sticky top-0 z-50">
      <div className="bg-zinc-50 border-b border-zinc-200 py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-medium text-zinc-600">
          <div className="hidden sm:flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            {t("header.freeShipping")}
          </div>
          <div className="flex gap-x-5 items-center ms-auto">
            <Link
              to="/track-order"
              className="hover:text-orange-600 transition-colors"
            >
              {t("header.trackOrder")}
            </Link>
            <div className="w-px h-3 bg-zinc-300 hidden sm:block"></div>
            <Link
              to="/contact"
              className="hover:text-orange-600 transition-colors"
            >
              {t("header.contactUs")}
            </Link>
            <div className="w-px h-3 bg-zinc-300 hidden sm:block"></div>
            <Link
              to="/complaint"
              className="hover:text-orange-600 transition-colors"
            >
              {t("header.orderComplaint")}
            </Link>
            <div className="w-px h-3 bg-zinc-300 hidden sm:block"></div>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
      <div className="bg-linear-to-r from-orange-500 to-orange-600 text-white px-4 sm:px-6 py-3 sm:py-4 shadow-lg relative z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3 md:gap-0">
            <button
              className="md:hidden p-1.5 hover:bg-white/20 rounded-lg transition-colors backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
            <Link
              to="/"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight whitespace-nowrap hover:text-orange-100 transition-colors drop-shadow-sm"
            >
              ShopDotMe
            </Link>
          </div>
          <div className="hidden md:block flex-1 max-w-2xl relative group">
            <div className="absolute inset-y-0 inset-s-0 flex items-center ps-4 pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("header.searchDesktop")}
              className="w-full bg-white text-gray-900 rounded-full py-2.5 ps-11 pe-5 focus:outline-none focus:ring-4 focus:ring-orange-400/30 transition-all shadow-inner placeholder:text-gray-400 text-sm font-medium"
            />
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to={isAuthenticated ? "/profile" : "/sign-in"}
              className="flex items-center gap-2 hover:bg-white/10 px-3 py-2 rounded-xl transition-all backdrop-blur-sm"
            >
              <User className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="hidden lg:block font-semibold text-sm">
                {isAuthenticated ? t("header.profile") : t("header.signIn")}
              </span>
            </Link>
            <Link
              to="/cart"
              className="flex items-center gap-2 hover:bg-white/10 px-3 py-2 rounded-xl transition-all backdrop-blur-sm relative"
            >
              <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="absolute top-0 inset-e-0 transform translate-x-1/4 -translate-y-1/4 bg-white text-orange-600 text-[10px] sm:text-xs font-black rounded-full h-5 w-5 sm:h-5 sm:w-5 border-2 border-orange-500 flex items-center justify-center shadow-sm">
                {cartItemNumbers}
              </span>
              <span className="hidden lg:block font-semibold text-sm">
                {t("header.cart")}
              </span>
            </Link>
          </div>
        </div>
      </div>
      <div className="md:hidden bg-orange-600 px-4 pb-4 shadow-md relative z-10">
        <div className="relative group">
          <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3.5 pointer-events-none">
            <Search className="h-4 w-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("header.searchMobile")}
            className="w-full bg-white text-gray-900 rounded-lg py-2.5 ps-10 pe-4 focus:outline-none focus:ring-4 focus:ring-orange-400/30 transition-all shadow-inner text-sm font-medium placeholder:text-gray-400"
          />
        </div>
      </div>
      <nav className="hidden md:block bg-white border-b border-gray-100 shadow-sm relative z-0">
        <div className="max-w-7xl mx-auto flex gap-2 px-4 sm:px-6 py-2 text-sm font-semibold text-gray-600">
          <Link
            to="/categories"
            className="px-4 py-2 rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all"
          >
            {t("header.categories")}
          </Link>
          <Link
            to="/deals"
            className="px-4 py-2 rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all"
          >
            {t("header.deals")}
          </Link>
          <Link
            to="/new"
            className="px-4 py-2 rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all"
          >
            {t("header.newArrivals")}
          </Link>
          <Link
            to="/bestsellers"
            className="px-4 py-2 rounded-full hover:bg-orange-50 hover:text-orange-600 transition-all"
          >
            {t("header.bestsellers")}
          </Link>
        </div>
      </nav>
      {isMobileMenuOpen && (
        <div className="md:hidden absolute w-full bg-white border-b border-gray-200 px-4 py-3 flex flex-col shadow-xl z-40 origin-top animate-in slide-in-from-top-2">
          <Link
            to="/categories"
            className="py-3.5 border-b border-gray-100 text-gray-700 hover:text-orange-600 font-medium flex items-center justify-between"
          >
            {t("header.categories")}
          </Link>
          <Link
            to="/deals"
            className="py-3.5 border-b border-gray-100 text-gray-700 hover:text-orange-600 font-medium flex items-center justify-between"
          >
            {t("header.deals")}
          </Link>
          <Link
            to="/new"
            className="py-3.5 border-b border-gray-100 text-gray-700 hover:text-orange-600 font-medium flex items-center justify-between"
          >
            {t("header.newArrivals")}
          </Link>
          <Link
            to="/bestsellers"
            className="py-3.5 text-gray-700 hover:text-orange-600 font-medium flex items-center justify-between"
          >
            {t("header.bestsellers")}
          </Link>
        </div>
      )}
    </header>
  );
}