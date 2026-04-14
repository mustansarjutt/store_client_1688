import { useEffect, useState } from "react";
import FilterSidebar from "../components/product/FilterSidebar";
import ProductGrid from "../components/product/ProductGrid";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getAllProducts } from "../api/product/getAllProducts";
import GenericError from "../components/common/GenericError";
import CustomLoader from "../components/common/CustomLoader";

export default function Home() {
  const [searchParams] = useSearchParams();
  const searchQuery = useSelector((state) => state.search.query);
  
  const filters = {
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    sort: searchParams.get("sort") || "desc",
  };
  
  const [products, setProducts] = useState(null);
  const [meta, setMeta] = useState(null);

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchProducts = async () => {
    setIsPageLoading(true);
    const { success, data, message: _message } = await getAllProducts({
      search: searchQuery,
      categoryId: filters.category,
      isActive: "true",
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      sortOrder: filters.sort
    });
    setIsPageLoading(false);

    if (success) {
      setProducts(data.data);
      setMeta(data.meta);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [searchParams, searchQuery]);

  if (isPageLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <aside className="w-full md:w-72 p-4 md:p-6 bg-white border-b md:border-b-0 md:border-e border-gray-200">
        <FilterSidebar />
      </aside>
      <main className="flex-1 p-4 md:p-6">
        <ProductGrid products={products || []} />
      </main>
    </div>
  );
}