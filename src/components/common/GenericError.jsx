import { useTranslation } from "react-i18next";
import { AlertOctagon, RefreshCw } from "lucide-react";

export default function GenericError() {
  const { t } = useTranslation();

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div 
      className="w-full min-h-100 flex flex-col items-center justify-center p-6 sm:p-8 bg-gray-50/50 rounded-xl"
    >
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
        <AlertOctagon className="w-8 h-8 text-red-600" />
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 text-center">
        {t("errors.title")}
      </h3>
      <p className="text-sm sm:text-base text-gray-500 max-w-sm text-center mb-6">
        {t("errors.description")}
      </p>
      <button
        onClick={handleRefresh}
        className="flex items-center justify-center gap-2 px-6 py-2.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-orange-600 font-medium rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
      >
        <RefreshCw className="w-4 h-4" />
        {t("errors.retryButton")}
      </button>
    </div>
  );
}