import { Calendar, ShoppingBag, ChevronRight, Copy, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function OrderCard({
  order,
  formatDateLocale,
  isArabic,
  getStatusStyles,
  getItemName,
}) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const copyOrderNumber = async () => {
    await navigator.clipboard.writeText(order.orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="group flex flex-col p-5 border border-gray-200 rounded-xl hover:border-orange-300 hover:shadow-md transition-all duration-200">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4 border-b border-gray-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-gray-900">
              {order.orderNumber}
            </h3>
            <button
              onClick={copyOrderNumber}
              className="text-gray-400 hover:text-orange-600 transition"
              title={t("order.copyOrderNumber")}
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDateLocale(order.createdAt)}</span>
          </div>
        </div>
        <span
          className={`px-3 py-1 text-xs font-bold rounded-full border uppercase tracking-wider whitespace-nowrap self-start ${getStatusStyles(
            order.status,
          )}`}
        >
          {t(`order.${order.status}`, order.status.replace("_", " "))}
        </span>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
            <ShoppingBag className="w-4 h-4 text-gray-400" />
            {t("order.itemsPurchased")}:
          </div>
          <ul className="text-sm text-gray-500 space-y-1">
            {order.items.slice(0, 2).map((item) => (
              <li key={item.id} className="truncate max-w-sm">
                {item.quantity}x {getItemName(item)}
              </li>
            ))}
            {order.items.length > 2 && (
              <li className="text-orange-500 font-medium mt-1">
                + {order.items.length - 2} {t("order.moreItems")}
              </li>
            )}
          </ul>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-4 sm:mt-0">
          <div className="text-left sm:text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              {t("order.totalAmount")}
            </p>
            <p className="text-xl font-extrabold text-gray-900">
              EGP {order.totalAmount}
            </p>
          </div>
          <button className="flex items-center justify-center p-2 bg-gray-50 text-gray-400 group-hover:bg-orange-50 group-hover:text-orange-600 rounded-lg transition-colors">
            <ChevronRight
              className={`w-5 h-5 ${isArabic ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}