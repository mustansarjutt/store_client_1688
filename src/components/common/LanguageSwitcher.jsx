import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.resolvedLanguage === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    const currentLang = i18n.resolvedLanguage;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = currentLang;
  }, [i18n]);

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-x-2 px-3 py-2 text-sm font-medium text-gray-600 transition-all duration-200 rounded-lg hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
      aria-label="Toggle language"
    >
      <Globe className="w-4 h-4 text-gray-500" />
      <span>{i18n.resolvedLanguage === "en" ? "العربية" : "English"}</span>
    </button>
  );
}
