import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, LogIn, Home } from "lucide-react";

export default function Unauthorized() {

  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans"
    >
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center flex flex-col items-center">
        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6 border border-red-100">
          <ShieldAlert className="w-10 h-10 text-red-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          {t("unauthorized.title")}
        </h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          {t("unauthorized.description")}
        </p>
        <div className="flex flex-col sm:flex-row w-full gap-3">
          <button
            onClick={() => navigate("/sign-in")}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-xl transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
          >
            <LogIn className="w-4 h-4" />
            {t("unauthorized.loginButton")}
          </button>
          <button
            onClick={() => navigate("/")}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
          >
            <Home className="w-4 h-4" />
            {t("unauthorized.homeButton")}
          </button>
        </div>
      </div>
    </div>
  );
}