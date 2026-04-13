import { useTranslation } from "react-i18next";
import { Package } from "lucide-react";

export default function NoOrder() {
  const { t } = useTranslation();
  
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="bg-gray-50 p-6 rounded-full mb-4 border border-gray-100">
        <Package className="w-12 h-12 text-gray-300" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">
        {t("order.noOrders")}
      </h3>
      <p className="text-gray-500 max-w-sm">{t("order.startShoppingPrompt")}</p>
    </div>
  );
}
