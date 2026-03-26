import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; 
import LanguageSwitcher from "../common/LanguageSwitcher";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { useSelector } from "react-redux";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <header className="bg-white font-sans w-full shadow-sm sticky top-0 z-50">
      <div className="bg-gray-50 border-b border-gray-100 py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs text-gray-600">
          <div className="hidden sm:block">{t('header.freeShipping')}</div>
          <div className="flex gap-x-4 items-center ms-auto">
            <Link to="/track-order" className="hover:text-orange-600 transition-colors">{t('header.trackOrder')}</Link>
            <Link to="/help-center" className="hover:text-orange-600 transition-colors">{t('header.helpCenter')}</Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
      <div className="bg-orange-500 text-white px-4 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-1 hover:bg-orange-600 rounded transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <Link to="/" className="text-2xl font-bold tracking-wide whitespace-nowrap hover:text-orange-100 transition-colors">
              LOGO
            </Link>
          </div>
          <div className="hidden md:block flex-1 max-w-2xl relative">
            <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={t('header.searchDesktop')}
              className="w-full bg-white text-gray-900 rounded-md py-2.5 ps-10 pe-4 focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all shadow-inner"
            />
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              to={isAuthenticated ? "/profile" : "/sign-in"}
              className="flex items-center gap-1.5 hover:text-orange-200 transition-colors"
            >
              <User className="h-6 w-6" />
              <span className="hidden lg:block font-medium text-sm">
                {isAuthenticated ? t('header.profile') : t('header.signIn')}
              </span>
            </Link>
            <Link to="/cart" className="flex items-center gap-1.5 hover:text-orange-200 transition-colors relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1.5 -inset-e-1.5 bg-white text-orange-600 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-sm">
                2
              </span>
              <span className="hidden lg:block font-medium text-sm">{t('header.cart')}</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="md:hidden bg-orange-500 px-4 pb-3">
        <div className="relative">
          <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder={t('header.searchMobile')}
            className="w-full bg-white text-gray-900 rounded-md py-2 ps-10 pe-4 focus:outline-none focus:ring-2 focus:ring-orange-300 transition-all"
          />
        </div>
      </div>
      <nav className="hidden md:block bg-white border-b border-gray-200 px-4 py-2 text-sm font-medium text-gray-700">
        <div className="max-w-7xl mx-auto flex gap-6">
          <Link to="/categories" className="hover:text-orange-600 transition-colors">{t('header.categories')}</Link>
          <Link to="/deals" className="hover:text-orange-600 transition-colors">{t('header.deals')}</Link>
          <Link to="/new" className="hover:text-orange-600 transition-colors">{t('header.newArrivals')}</Link>
          <Link to="/bestsellers" className="hover:text-orange-600 transition-colors">{t('header.bestsellers')}</Link>
        </div>
      </nav>
      {isMobileMenuOpen && (
        <div className="md:hidden absolute w-full bg-white border-b border-gray-200 px-4 py-2 flex flex-col shadow-lg z-40">
          <Link to="/categories" className="py-3 border-b border-gray-100 text-gray-700 hover:text-orange-600">{t('header.categories')}</Link>
          <Link to="/deals" className="py-3 border-b border-gray-100 text-gray-700 hover:text-orange-600">{t('header.deals')}</Link>
          <Link to="/new" className="py-3 border-b border-gray-100 text-gray-700 hover:text-orange-600">{t('header.newArrivals')}</Link>
          <Link to="/bestsellers" className="py-3 text-gray-700 hover:text-orange-600">{t('header.bestsellers')}</Link>
        </div>
      )}
    </header>
  );
}