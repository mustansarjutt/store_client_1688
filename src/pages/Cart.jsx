import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import EmptyCart from "../components/cart/EmptyCart";
import { Trash2, Check, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import CustomLoader from "../components/common/CustomLoader";
import GenericError from "../components/common/GenericError";
import { getCart } from "../api/cart/getCart";
import { increaseItem } from "../api/cart/increaseItem";
import { toast } from "react-hot-toast";
import { decreaseItem } from "../api/cart/decreaseItem";
import { removeFromCart } from "../api/cart/removeFromCart";
import { calculateTotals } from "../utils/cartHelpers";
import { useDispatch } from "react-redux";
import { setCartState } from "../features/cart/cartSlice";

export default function Cart() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isArabic = i18n.language === "ar";

  const formatPrice = (price) =>
    new Intl.NumberFormat(isArabic ? "ar-EG" : "en-EG", {
      style: "currency",
      currency: "EGP",
      maximumFractionDigits: 2,
    }).format(price || 0);

  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [isError, setIsError] = useState(false);
  const [items, setItems] = useState(null);
  
  const dispatch = useDispatch();
  const fetchCart = async (showGlobalLoader = true) => {
    if (showGlobalLoader) setIsLoading(true);
    
    const { success, data } = await getCart();
    
    if (showGlobalLoader) setIsLoading(false);

    if (success) {
      setItems(data.items);
      dispatch(setCartState(data.items));
      setIsError(false);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchCart(true);
  }, []);

  const handleQuantityChange = async (actionFn, variantId) => {
    // have to handle the slug issue
    setUpdatingId(variantId);
    const { success, message } = await actionFn(variantId);

    if (success) {
      toast.success(message);
      await fetchCart(false);
    } else {
      toast.error(message);
    }
    setUpdatingId(null);
  };

  if (isLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  if (!items || items.length === 0) return <EmptyCart />;

  const { totalPrice } = calculateTotals(items);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          {t("cart.title", "Shopping Cart")}
        </h1>
        <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">
          <section
            aria-labelledby="cart-heading"
            className="lg:col-span-7 xl:col-span-8"
          >
            <h2 id="cart-heading" className="sr-only">
              {t("cart.items", "Items in your shopping cart")}
            </h2>
            <ul
              role="list"
              className="divide-y divide-gray-200 border-b border-t border-gray-200"
            >
              {items.map((item) => {
                const isUpdating = updatingId === item.id;
                return (
                  <li key={item.id} className={`flex py-6 sm:py-8 transition-opacity duration-200 ${isUpdating ? "opacity-60" : "opacity-100"}`}>
                    <div className="shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                      <img
                        src={item.image || "https://via.placeholder.com/150"}
                        alt={isArabic ? item.nameAr : item.nameEn}
                        className="h-24 w-24 object-cover object-center sm:h-32 sm:w-32 mix-blend-multiply"
                      />
                    </div>
                    <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                      <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                        <div>
                          <div className="flex justify-between">
                            <h3 className="text-base font-semibold text-gray-900 hover:text-gray-700 hover:underline">
                              <Link to={`/product/${item?.slug}`}>
                                {isArabic ? item.nameAr : item.nameEn}
                              </Link>
                            </h3>
                          </div>
                          <p className="mt-1 text-sm text-gray-500">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                        <div className="mt-4 sm:mt-0 sm:pr-9 flex items-center justify-between sm:justify-end gap-4">
                          <div className="flex h-10 w-28 items-center justify-between rounded-lg border border-gray-200 bg-white p-1">
                            <button
                              type="button"
                              disabled={isUpdating || item.quantity <= 1}
                              onClick={() => handleQuantityChange(decreaseItem, item.variantId)}
                              className="flex h-full w-8 items-center justify-center rounded text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              <span className="text-lg leading-none">−</span>
                            </button>
                            <span className="text-sm font-semibold text-gray-900 flex items-center justify-center w-6">
                              {isUpdating ? <Loader2 className="h-4 w-4 animate-spin text-gray-500" /> : item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => handleQuantityChange(increaseItem, item.variantId)}
                              className="flex h-full w-8 items-center justify-center rounded text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              <span className="text-lg leading-none">+</span>
                            </button>
                          </div>
                          <div className="absolute right-0 top-0 sm:static sm:ml-4">
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => handleQuantityChange(removeFromCart, item.variantId)}
                              className="-m-2 inline-flex p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 flex items-center space-x-2 text-sm text-gray-700">
                        <Check className="h-5 w-5 text-green-500" />
                        <span>{t("cart.inStock", "In stock")}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
          <section
            aria-labelledby="summary-heading"
            className="mt-16 rounded-2xl bg-gray-50 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8 xl:col-span-4"
          >
            <h2
              id="summary-heading"
              className="text-lg font-medium text-gray-900"
            >
              {t("cart.orderSummary", "Order summary")}
            </h2>
            <dl className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">
                  {t("cart.subtotal", "Subtotal")}
                </dt>
                <dd className="text-sm font-medium text-gray-900">
                  {formatPrice(totalPrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt className="flex text-sm text-gray-600">
                  <span>{t("cart.shipping", "Shipping estimate")}</span>
                </dt>
                <dd className="text-sm font-medium text-gray-900">
                  {t("cart.calculatedAtCheckout", "Calculated at checkout")}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt className="text-base font-bold text-gray-900">
                  {t("cart.orderTotal", "Order total")}
                </dt>
                <dd className="text-base font-bold text-gray-900">
                  {formatPrice(totalPrice)}
                </dd>
              </div>
            </dl>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => navigate("/checkout")}
                disabled={totalPrice === 0 || updatingId !== null}
                className="w-full rounded-xl border border-transparent bg-gray-900 px-4 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-gray-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 focus:ring-offset-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t("cart.checkout", "Proceed to Checkout")}
              </button>
            </div>
            <div className="mt-4 flex justify-center text-center text-sm text-gray-500">
              <p>
                {t("cart.or", "or")}{" "}
                <Link
                  to="/"
                  className="font-medium text-gray-900 hover:text-gray-700 hover:underline inline-flex items-center gap-1"
                >
                  {t("cart.continueShopping", "Continue Shopping")}
                  <span aria-hidden="true" className="ltr:inline rtl:hidden">&rarr;</span>
                  <span aria-hidden="true" className="rtl:inline ltr:hidden">&larr;</span>
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}