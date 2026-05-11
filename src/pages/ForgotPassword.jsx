import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Mail, ArrowLeft, ArrowRight, Loader2, KeyRound } from "lucide-react";
import { forgotPassword } from "../api/auth/forgotPassword";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setEmail as setTempEmail } from "../features/temp/tempSlice";

export default function ForgotPassword() {
  const { t, i18n } = useTranslation();

  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    const { success, message } = await forgotPassword(email);
    setIsLoading(false);

    if (success) {
      toast.success(message);
      dispatch(setTempEmail(email));
      setEmail("");
      navigate("/reset-password", { replace: true });
    } else {
      toast.error(message);
    }
  };

  const isFormValid = email.length > 5 && email.includes("@");
  const isArabic = i18n.language === "ar";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
          <KeyRound className="h-8 w-8 text-orange-600" />
        </div>
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          {t("reset.title")}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 px-4">
          {t("reset.subtitle")}
        </p>
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white py-8 px-4 shadow-sm sm:rounded-xl sm:px-10 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                {t("reset.emailLabel")}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 ps-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all"
                  placeholder={t("reset.emailPlaceholder")}
                />
              </div>
            </div>
            <div>
              <button
                type="submit"
                disabled={!isFormValid || isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{t("reset.sending")}</span>
                  </>
                ) : (
                  <span>{t("reset.submitButton")}</span>
                )}
              </button>
            </div>
          </form>
        </div>
        <div className="mt-6 text-center">
          <Link
            to="/sign-in"
            replace
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            {isArabic ? (
              <ArrowRight className="h-4 w-4" />
            ) : (
              <ArrowLeft className="h-4 w-4" />
            )}
            {t("reset.backToLogin")}
          </Link>
        </div>
      </div>
    </div>
  );
}
