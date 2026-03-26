import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function CustomLoader() {
  const { t } = useTranslation();

  const displayText = t("common.loading");

  return (
    <div 
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm transition-opacity duration-300"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute w-16 h-16 border-4 border-orange-100 rounded-full"></div>
        <div className="absolute w-16 h-16 border-4 border-orange-600 rounded-full border-t-transparent animate-spin"></div>
        <Loader2 className="w-6 h-6 text-orange-600 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
      </div>
      <p className="mt-6 text-sm font-medium text-gray-600 animate-pulse tracking-wide">
        {displayText}
      </p>
    </div>
  );
}