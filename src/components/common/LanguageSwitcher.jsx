import { useEffect } from "react";
import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
  }

  useEffect(() => {
    const currentLang = i18n.language;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = currentLang;
  }, [i18n.language]);

  return (
    <button onClick={toggleLanguage} className="px-1 py-0.5 border rounded bg-orange-500 hover:bg-orange-600 text-white cursor-pointer text-[13px]">
      {i18n.language === 'en' ? 'العربية' : 'English'}
    </button>
  );
}

export default LanguageSwitcher;