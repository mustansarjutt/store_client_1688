import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Package, ChevronRight } from "lucide-react";

export default function OrdersTab({ formatDate, isArabic }) {
  const { t } = useTranslation();

  const [orders] = useState([
    {
      id: "ORD-98237",
      date: "2026-03-10",
      status: "Delivered",
      total: "$124.50",
    },
    {
      id: "ORD-87123",
      date: "2026-02-28",
      status: "Processing",
      total: "$89.99",
    },
  ]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {t("profile.orderHistory")}
        </h2>

        {orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-orange-300 transition-colors gap-4"
              >
                <div>
                  <div className="font-semibold text-gray-900">{order.id}</div>
                  <div className="text-sm text-gray-500">
                    {formatDate(order.date)}
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-6 sm:w-1/2">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.status === "Delivered"
                      ? t("profile.statusDelivered")
                      : t("profile.statusProcessing")}
                  </span>
                  <span className="font-bold text-gray-900">{order.total}</span>
                  <button className="text-gray-400 hover:text-orange-600 transition-colors">
                    <ChevronRight
                      className={`w-5 h-5 ${isArabic ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              {t("profile.noOrders")}
            </h3>
            <p className="text-gray-500">{t("profile.startShoppingPrompt")}</p>
          </div>
        )}
      </div>
    </div>
  );
}