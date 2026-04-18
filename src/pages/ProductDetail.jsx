import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useNavigate } from "react-router-dom";
import CustomLoader from "../components/common/CustomLoader";
import GenericError from "../components/common/GenericError";
import { getProduct } from "../api/product/getProduct";
import { toast } from "react-hot-toast";
import { Heart, Loader2 } from "lucide-react";
import { addToCart } from "../api/cart/addToCart";
import { useSelector } from "react-redux";

export default function ProductDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isOrderingNow, setIsOrderingNow] = useState(false);

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(null);

  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  useEffect(() => {
    const fetchProduct = async () => {
      setIsPageLoading(true);
      setIsError(false);

      const { success, data } = await getProduct(slug);

      if (success && data?.data) {
        setProduct(data.data);
      } else {
        setIsError(true);
      }
      setIsPageLoading(false);
    };

    if (slug) fetchProduct();
  }, [slug]);

  useEffect(() => {
    if (product) {
      const defaultVariant = product.variants?.[0] || null;
      setSelectedVariant(defaultVariant);
      setActiveImage(
        product.images?.find((img) => img.isPrimary)?.url ||
          product.images?.[0]?.url ||
          "https://via.placeholder.com/600",
      );
      setQuantity(defaultVariant?.stock > 0 ? 1 : 0);
    }
  }, [product]);

  const handleVariantSelect = (variant) => {
    setSelectedVariant(variant);
    if (variant.stock <= 0) {
      setQuantity(0);
    } else if (quantity > variant.stock) {
      setQuantity(variant.stock);
    } else if (quantity === 0) {
      setQuantity(1);
    }
  };

  const handleQuantity = (type) => {
    if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    } else if (type === "increase" && quantity < selectedVariant?.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleAddToCart = async (isRedirecting = false) => {
    if (!isAuthenticated) {
      // yet to handle
      navigate("/sign-in")
    }
    if (!selectedVariant) return;

    const actionSetter = isRedirecting ? setIsOrderingNow : setIsAddingToCart;
    actionSetter(true);

    const productVariant = {
      variantId: selectedVariant.id,
      quantity,
      image: activeImage,
      slug
    };

    const { success, message } = await addToCart(productVariant);

    actionSetter(false);

    if (success) {
      toast.success(message);
      if (isRedirecting) {
        navigate("/checkout");
      }
    } else {
      toast.error(message);
    }
  };

  if (isPageLoading) return <CustomLoader />;
  if (isError || !product) return <GenericError />;

  const isArabic = i18n.language === "ar";
  const productName = isArabic ? product.nameAr : product.nameEn;
  const productDescription = isArabic
    ? product.descriptionAr
    : product.descriptionEn;
  const categoryName = isArabic
    ? product.category?.nameAr
    : product.category?.nameEn;
  const isOutOfStock = selectedVariant ? selectedVariant.stock <= 0 : true;

  const formattedPrice = new Intl.NumberFormat(isArabic ? "ar-EG" : "en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(selectedVariant?.price || 0);

  const isActionDisabled = isOutOfStock || isAddingToCart || isOrderingNow;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-white">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
        <div className="flex flex-col-reverse lg:flex-row gap-4">
          <div className="flex w-full lg:w-24 flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible py-2 lg:py-0 scrollbar-hide">
            {product.images?.length > 0
              ? product.images.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setActiveImage(img.url)}
                    className={`relative shrink-0 aspect-square w-20 lg:w-full cursor-pointer overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                      activeImage === img.url
                        ? "border-gray-900 shadow-sm"
                        : "border-transparent hover:border-gray-300 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.altText || productName}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))
              : null}
          </div>
          <div className="relative aspect-4/5 w-full flex-1 overflow-hidden rounded-2xl bg-gray-50 border border-gray-100">
            <img
              src={activeImage}
              alt={productName}
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
        <div className="mt-10 px-4 sm:px-0 lg:mt-0">
          <div className="mb-4">
            <h2 className="mb-1 text-sm font-medium uppercase tracking-wide text-gray-500">
              {categoryName}
            </h2>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {productName}
            </h1>
          </div>
          <div className="mb-6 flex items-center gap-4">
            <p className="text-3xl font-semibold text-gray-900">
              {formattedPrice}
            </p>
            {isOutOfStock && (
              <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-600 border border-red-100">
                {t("productDetail.outOfStock", "Out of Stock")}
              </span>
            )}
          </div>
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-900">
                {t("productDetail.variant", "Select Variant")}
              </h3>
              <span
                className={`text-sm ${selectedVariant?.stock > 0 ? "text-green-600" : "text-red-500"}`}
              >
                {selectedVariant?.stock > 0
                  ? `${selectedVariant.stock} ${t("productDetail.inStock", "in stock")}`
                  : t("productDetail.outOfStock", "Out of Stock")}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.variants?.map((variant) => {
                const isSelected = selectedVariant?.id === variant.id;
                const isVariantOOS = variant.stock <= 0;

                return (
                  <button
                    key={variant.id}
                    onClick={() => handleVariantSelect(variant)}
                    className={`rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 ${
                      isSelected
                        ? "border-gray-900 bg-gray-900 text-white shadow-md"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                    } ${isVariantOOS && !isSelected ? "opacity-50 line-through decoration-gray-400" : ""}`}
                  >
                    {isArabic ? variant.nameAr : variant.nameEn}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mb-6">
            <h3 className="mb-2 text-sm font-medium text-gray-900">
              {t("productDetail.quantity", "Quantity")}
            </h3>
            <div className="flex h-12 w-32 items-center justify-between rounded-xl border border-gray-200 bg-white p-1">
              <button
                type="button"
                onClick={() => handleQuantity("decrease")}
                disabled={quantity <= 1 || isOutOfStock}
                className="flex h-full w-10 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <span className="text-xl leading-none">−</span>
              </button>
              <span className="text-sm font-semibold text-gray-900 w-6 text-center">
                {isOutOfStock ? 0 : quantity}
              </span>
              <button
                type="button"
                onClick={() => handleQuantity("increase")}
                disabled={quantity >= selectedVariant?.stock || isOutOfStock}
                className="flex h-full w-10 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <span className="text-xl leading-none">+</span>
              </button>
            </div>
          </div>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row">
            <button
              disabled={isActionDisabled}
              onClick={() => handleAddToCart(false)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-gray-900 bg-white px-6 py-3 text-base font-semibold text-gray-900 transition-all hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400 disabled:bg-gray-50"
            >
              {isAddingToCart ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                t("productDetail.addToCart", "Add to Cart")
              )}
            </button>
            <button
              disabled={isActionDisabled}
              onClick={() => handleAddToCart(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-gray-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:shadow-none"
            >
              {isOrderingNow ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                t("productDetail.orderNow", "Order Now")
              )}
            </button>
            <button
              className="flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white p-3 text-gray-400 transition-all hover:border-red-100 hover:bg-red-50 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              title={t("productDetail.addToWishlist", "Add to Wishlist")}
            >
              <Heart className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
          <div className="border-t border-gray-100 pt-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              {t("productDetail.description", "Description")}
            </h3>
            <div className="prose prose-sm text-gray-600 max-w-none leading-relaxed">
              <p>{productDescription}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}