import { useState, useEffect } from "react";

const categories = [
  { name: "Apparel", image: "https://picsum.photos/seed/cat1/100/100" },
  { name: "Electronics", image: "https://picsum.photos/seed/cat2/100/100" },
  { name: "Home & Garden", image: "https://picsum.photos/seed/cat3/100/100" },
  { name: "Beauty", image: "https://picsum.photos/seed/cat4/100/100" },
  { name: "Packaging", image: "https://picsum.photos/seed/cat5/100/100" },
  { name: "Machinery", image: "https://picsum.photos/seed/cat6/100/100" },
  { name: "Vehicles", image: "https://picsum.photos/seed/cat7/100/100" },
  { name: "Sports", image: "https://picsum.photos/seed/cat8/100/100" },
  { name: "Toys", image: "https://picsum.photos/seed/cat9/100/100" },
  { name: "Shoes", image: "https://picsum.photos/seed/cat10/100/100" },
];

const bannerSlides = [
  {
    id: 1,
    title: "Super September Sale",
    subtitle: "Up to 50% Off Factory Direct",
    bg: "from-orange-500 to-red-500",
  },
  {
    id: 2,
    title: "New Tech Arrivals",
    subtitle: "Source the latest electronics",
    bg: "from-blue-500 to-indigo-600",
  },
  {
    id: 3,
    title: "Global Sourcing Festival",
    subtitle: "Lower MOQs, Higher Margins",
    bg: "from-emerald-500 to-teal-600",
  },
];

const featuredProducts = Array.from({ length: 4 }).map((_, i) => ({
  id: `feat-${i}`,
  title: "Premium Factory Direct Heavy Duty Industrial Machinery Parts",
  price: (Math.random() * 500 + 50).toFixed(2),
  moq: Math.floor(Math.random() * 5) + 1,
  image: `https://picsum.photos/seed/${i + 50}/400/400`,
  discount: "15% OFF",
}));

const mockProducts = Array.from({ length: 15 }).map((_, i) => ({
  id: i,
  title: "Wholesale Custom Logo High Quality Wireless Bluetooth Headphones Over Ear",
  price: (Math.random() * 50 + 5).toFixed(2),
  moq: Math.floor(Math.random() * 100) + 10,
  supplier: "Shenzhen Tech Electronics Co., Ltd.",
  image: `https://picsum.photos/seed/${i + 20}/300/300`,
}));

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === bannerSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-12 font-sans">
      
      {/* 1. Sales Information Banner Carousel */}
      <section className="container mx-auto px-4 py-4">
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-md group">
          {bannerSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out flex flex-col justify-center px-10 md:px-20 bg-linear-to-r ${slide.bg} ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <span className="bg-white/20 text-white w-max px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
                Limited Time
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-2 drop-shadow-sm">
                {slide.title}
              </h2>
              <p className="text-white/90 text-lg md:text-xl font-medium mb-6 drop-shadow-sm">
                {slide.subtitle}
              </p>
              <button className="bg-white text-gray-900 w-max px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg">
                Shop Now
              </button>
            </div>
          ))}
          
          {/* Carousel Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
            {bannerSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-white scale-125 w-6" : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Horizontal Categories Bar */}
      <section className="container mx-auto px-4 py-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex space-x-6 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center min-w-20 cursor-pointer group"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 mb-3 border-2 border-transparent group-hover:border-orange-500 transition-all shadow-sm">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="text-xs text-gray-700 text-center font-medium group-hover:text-orange-600 transition-colors">
                  {cat.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products Section */}
      <section className="container mx-auto px-4 py-4">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-orange-500 text-3xl leading-none">🔥</span> Featured Deals
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-red-100 group flex flex-row lg:flex-col cursor-pointer"
            >
              <div className="relative w-2/5 lg:w-full aspect-square bg-gray-100 overflow-hidden shrink-0">
                <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded z-10">
                  {product.discount}
                </span>
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex flex-col justify-center flex-1">
                <h3 className="text-sm text-gray-800 font-medium line-clamp-2 mb-2 group-hover:text-red-600 transition-colors">
                  {product.title}
                </h3>
                <div className="flex items-baseline gap-1 text-red-600 mb-1">
                  <span className="text-sm font-bold">$</span>
                  <span className="text-2xl font-extrabold">{product.price}</span>
                </div>
                <span className="text-xs text-gray-500 font-medium bg-gray-100 w-max px-2 py-1 rounded">
                  Min. Order: {product.moq} pcs
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Recommended / Sourcing Products Grid */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Just For You
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Based on global sourcing trends
            </p>
          </div>
          <button className="text-sm text-orange-500 hover:text-orange-600 font-medium bg-orange-50 px-4 py-2 rounded-full transition-colors">
            View More
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {mockProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white p-3 rounded-xl border border-gray-100 hover:border-orange-500 hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col"
            >
              <div className="aspect-square bg-gray-50 rounded-lg mb-3 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <h3 className="text-sm text-gray-700 font-medium line-clamp-2 leading-tight mb-2 group-hover:text-orange-600 transition-colors">
                {product.title}
              </h3>
              <div className="mt-auto">
                <div className="flex items-baseline gap-1 text-orange-600">
                  <span className="text-sm font-bold">$</span>
                  <span className="text-xl font-extrabold">{product.price}</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-600 font-medium bg-gray-100 px-2 py-1 rounded">
                    MOQ: {product.moq} pcs
                  </span>
                </div>
                <div className="text-[11px] text-gray-400 mt-3 border-t border-gray-100 pt-2 truncate flex items-center gap-1">
                  <svg className="w-3 h-3 text-gray-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                  </svg>
                  <span className="truncate">{product.supplier}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}