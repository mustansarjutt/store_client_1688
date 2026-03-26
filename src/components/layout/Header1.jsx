import { useState } from "react";
import { Link } from "react-router-dom";
import LanguageSwitcher from "../common/LanguageSwitcher";

export default function Header() {
  const [searchContext, setSearchContext] = useState("Products");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log(`Searching for ${searchQuery} in ${searchContext}`);
  };

  return (
    <header className="bg-white font-sans w-full shadow-sm sticky top-0 z-50">
      <div className="bg-gray-100 py-1.5 text-xs text-gray-600 border-b border-gray-200 hidden lg:block">
        <span className="hover:text-orange-600 cursor-pointer transition-colors">
          Help Center
        </span>
        <LanguageSwitcher />
      </div>
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex flex-wrap items-center justify-between gap-y-3 gap-x-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              className="lg:hidden text-gray-600 hover:text-orange-600 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl md:text-2xl shadow-md">
                S
              </div>
              <span className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">
                Source<span className="text-orange-600">Pro</span>
              </span>
            </a>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 shrink-0 order-2 lg:order-3">
            <Link
              to="/sign-in"
              className="hidden sm:flex flex-col items-center cursor-pointer group"
            >
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-orange-600 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                ></path>
              </svg>
              <div className="text-[11px] text-gray-500 mt-1 flex flex-col items-center leading-none">
                <span>Sign In</span>
              </div>
            </Link>

            <Link
              to="/message"
              className="flex flex-col items-center cursor-pointer group relative"
            >
              <div className="relative">
                <svg
                  className="w-6 h-6 text-gray-600 group-hover:text-orange-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  ></path>
                </svg>
                <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                  2
                </span>
              </div>
              <span className="text-[11px] text-gray-500 mt-1 font-medium group-hover:text-orange-600 hidden sm:block">
                Messages
              </span>
            </Link>

            <a
              href="/cart"
              className="flex flex-col items-center cursor-pointer group"
            >
              <svg
                className="w-6 h-6 text-gray-600 group-hover:text-orange-600 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
              <span className="text-[11px] text-gray-500 mt-1 font-medium group-hover:text-orange-600 hidden sm:block">
                Cart
              </span>
            </a>
          </div>

          <div className="w-full lg:flex-1 lg:max-w-3xl order-3 lg:order-2 lg:px-6">
            <form
              onSubmit={handleSearch}
              className="flex items-center border-2 border-orange-500 rounded-full overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow h-10 md:h-12"
            >
              <select
                value={searchContext}
                onChange={(e) => setSearchContext(e.target.value)}
                className="bg-gray-50 border-r border-gray-200 text-gray-700 text-sm py-2 px-3 h-full focus:outline-none cursor-pointer hidden sm:block"
              >
                <option value="Products">Products</option>
                <option value="Manufacturers">Manufacturers</option>
              </select>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What are you looking for..."
                className="flex-1 w-full py-2 px-4 text-sm text-gray-700 h-full focus:outline-none"
              />

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 md:px-8 h-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  ></path>
                </svg>
                <span className="hidden sm:block">Search</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 hidden lg:block">
        <div className="container mx-auto px-4 flex items-center gap-8 py-3 text-sm font-medium text-gray-700">
          <a
            href="/categories"
            className="flex items-center gap-2 hover:text-orange-600 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
            All Categories
          </a>
          <a
            href="/ready-to-ship"
            className="hover:text-orange-600 transition-colors"
          >
            Ready to Ship
          </a>
          <a href="/ppe" className="hover:text-orange-600 transition-colors">
            Personal Protective Equipment
          </a>
          <a
            href="/trade-assurance"
            className="hover:text-orange-600 transition-colors"
          >
            Trade Assurance
          </a>
          <a
            href="/sale"
            className="text-orange-600 font-bold hover:text-orange-700 transition-colors"
          >
            🔥 Super September Sale
          </a>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg pb-4 px-4 flex flex-col z-40">
          <a
            href="/categories"
            className="py-3 border-b border-gray-50 text-gray-700 font-medium"
          >
            All Categories
          </a>
          <a
            href="/ready-to-ship"
            className="py-3 border-b border-gray-50 text-gray-700 font-medium"
          >
            Ready to Ship
          </a>
          <a
            href="/trade-assurance"
            className="py-3 border-b border-gray-50 text-gray-700 font-medium"
          >
            Trade Assurance
          </a>
          <a
            href="/sale"
            className="py-3 border-b border-gray-50 text-orange-600 font-bold"
          >
            🔥 Super September Sale
          </a>
          <a
            href="/signin"
            className="py-3 text-gray-700 font-medium mt-2 flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              ></path>
            </svg>
            Sign In / Join Free
          </a>
        </div>
      )}
    </header>
  );
}
