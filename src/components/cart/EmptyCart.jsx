import { ShoppingBag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function EmptyCart() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-gray-400">
        <ShoppingBag className="h-12 w-12" strokeWidth={1.5} />
      </div>
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
        {t("cart.emptyTitle", "Your cart is empty")}
      </h2>
      <p className="mb-8 text-gray-500">
        {t(
          "cart.emptyDesc",
          "Looks like you haven't added anything to your cart yet.",
        )}
      </p>
      <Link
        to="/"
        className="rounded-xl bg-gray-900 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-gray-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
      >
        {t("cart.continueShopping", "Continue Shopping")}
      </Link>
    </div>
  );
}