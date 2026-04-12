import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getAllCategories } from "../../api/categories/getAllCategories";
import CustomLoader from "../common/CustomLoader";
import GenericError from "../common/GenericError";

export default function FilterSidebar() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [searchParams, setSearchParams] = useSearchParams();

  const [priceRange, setPriceRange] = useState({
    min: searchParams.get("minPrice") || "",
    max: searchParams.get("maxPrice") || "",
  });

  useEffect(() => {
    setPriceRange({
      min: searchParams.get("minPrice") || "",
      max: searchParams.get("maxPrice") || "",
    });
  }, [searchParams]);

  const updateUrlParam = (key, value) => {
    if (value && value !== "all") {
      searchParams.set(key, value);
    } else {
      searchParams.delete(key);
    }
    setSearchParams(searchParams);
  };

  const handlePriceSubmit = (e) => {
    e.preventDefault();
    updateUrlParam("minPrice", priceRange.min);
    updateUrlParam("maxPrice", priceRange.max);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    setIsLoading(true);
    const { success, data, message: _message } = await getAllCategories();
    setIsLoading(false);

    if (success) {
      setCategories(data.data);
    } else {
      setIsError(true);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  const currentCategory = searchParams.get("category") || "all";
  const currentSort = searchParams.get("sort") || "desc";

  if (isLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">
          {t("productFilter.filters", "Filters")}
        </h2>
        {Array.from(searchParams.keys()).length > 0 && (
          <button
            onClick={clearFilters}
            className="text-sm text-red-500 hover:text-red-700 underline transition-colors"
          >
            {t("productFilter.clearAll", "Clear All")}
          </button>
        )}
      </div>
      <div>
        <h3 className="font-semibold text-gray-700 mb-3">
          {t("productFilter.sortBy", "Sort By")}
        </h3>
        <select
          value={currentSort}
          onChange={(e) => updateUrlParam("sort", e.target.value)}
          className="w-full border border-gray-300 rounded-md shadow-sm focus:border-orange-500 focus:ring-orange-500 outline-none p-2 bg-white text-gray-700"
        >
          <option value="desc">{t("productFilter.newest", "Newest First")}</option>
          <option value="asc">{t("productFilter.oldest", "Oldest First")}</option>
        </select>
      </div>
      <hr className="border-gray-200" />
      <div>
        <h3 className="font-semibold text-gray-700 mb-3">
          {t("productFilter.categories", "Categories")}
        </h3>
        <div className="flex flex-col gap-3">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                value={cat.id}
                checked={currentCategory === cat.id}
                onChange={(e) => updateUrlParam("category", e.target.value)}
                className="w-4 h-4 text-orange-500 bg-gray-100 border-gray-300 focus:ring-orange-500 focus:ring-2 cursor-pointer"
              />
              <span
                className={`text-sm transition-colors ${
                  currentCategory === cat.id
                    ? "text-orange-600 font-semibold"
                    : "text-gray-600 group-hover:text-orange-500"
                }`}
              >
                {isArabic ? cat.nameAr : cat.nameEn}
              </span>
            </label>
          ))}
        </div>
      </div>
      <hr className="border-gray-200" />
      <div>
        <h3 className="font-semibold text-gray-700 mb-3">
          {t("productFilter.priceRange", "Price Range (EGP)")}
        </h3>
        <form onSubmit={handlePriceSubmit} className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              placeholder={t("productFilter.min", "Min")}
              value={priceRange.min}
              onChange={(e) =>
                setPriceRange({ ...priceRange, min: e.target.value })
              }
              className="w-full border border-gray-300 rounded-md shadow-sm focus:border-orange-500 focus:ring-orange-500 outline-none p-2 text-sm"
            />
            <span className="text-gray-400">-</span>
            <input
              type="number"
              min="0"
              placeholder={t("productFilter.max", "Max")}
              value={priceRange.max}
              onChange={(e) =>
                setPriceRange({ ...priceRange, max: e.target.value })
              }
              className="w-full border border-gray-300 rounded-md shadow-sm focus:border-orange-500 focus:ring-orange-500 outline-none p-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-orange-100 text-orange-600 hover:bg-orange-200 font-semibold py-2 rounded-md transition-colors text-sm"
          >
            {t("productFilter.apply", "Apply Price")}
          </button>
        </form>
      </div>
    </div>
  );
};
