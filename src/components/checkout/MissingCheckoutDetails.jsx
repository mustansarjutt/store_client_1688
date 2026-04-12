import { AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function MissingCheckoutDetails() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-3xl mx-auto p-10">
      <div className="flex flex-col items-center justify-center text-center bg-white border border-gray-200 rounded-2xl shadow-sm px-8 py-10">
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-orange-50 mb-4">
          <AlertCircle className="w-7 h-7 text-orange-500" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">
          {t("checkout.missingDetailsTitle", "Missing Checkout Details")}
        </h2>
        <p className="mt-2 text-gray-500 max-w-md">
          {t(
            "checkout.missingDetailsDesc",
            "Please complete your contact and shipping details before proceeding to payment.",
          )}
        </p>
      </div>
    </div>
  );
}