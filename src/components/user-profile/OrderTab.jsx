import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Receipt } from "lucide-react";
import { getUserOrders } from "../../api/order/getUserOrders";
import CustomLoader from "../common/CustomLoader";
import GenericError from "../common/GenericError";
import NoOrder from "../order/NoOrder";
import OrderPagination from "../order/OrderPagination";
import OrderCard from "../order/OrderCard";

export default function OrdersTab({ isArabic }) {
  const { t, i18n } = useTranslation();

  const [orders, setOrders] = useState([]);
  const [meta, setMeta] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [page, setPage] = useState(1);

  const fetchOrders = async (currentPage) => {
    setIsLoading(true);
    const { success, data } = await getUserOrders({
      page: currentPage,
      limit: 10,
    });
    setIsLoading(false);

    if (success) {
      setOrders(data.data);
      setMeta(data.meta);
      setIsError(false);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchOrders(page);
  }, [page]);

  const getItemName = (item) => {
    const currentLang = i18n.language || "en";
    return currentLang.startsWith("ar")
      ? item.nameArAtPurchase
      : item.nameEnAtPurchase;
  };

  const formatDateLocale = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    const locale = i18n.language?.startsWith("ar") ? "ar-SA" : "en-US";
    return new Date(dateString).toLocaleDateString(locale, options);
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "PENDING_PAYMENT":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "PAID":
        return "bg-teal-100 text-teal-700 border-teal-200";
      case "PROCESSING":
        return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "SHIPPED":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "COMPLETED":
        return "bg-green-100 text-green-700 border-green-200";
      case "CANCELED":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  if (isLoading && !orders.length) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
      {isLoading && orders.length > 0 && (
        <div className="absolute inset-0 z-10 bg-white/50 backdrop-blur-[1px] flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      )}
      <div className="p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-8">
          <Receipt className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900">
            {t("order.orderHistory")}
          </h2>
        </div>
        {orders.length > 0 ? (
          <div className="space-y-5">
            {orders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                formatDateLocale={formatDateLocale}
                isArabic={isArabic}
                getStatusStyles={getStatusStyles}
                getItemName={getItemName}
              />
            ))}
            {meta && meta.totalPages > 1 && (
              <OrderPagination meta={meta} setPage={setPage} />
            )}
          </div>
        ) : (
          <NoOrder />
        )}
      </div>
    </div>
  );
}
