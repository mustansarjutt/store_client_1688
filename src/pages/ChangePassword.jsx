import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { toast } from "react-hot-toast";
import CheckIcon from "../components/sign-up/CheckIcon";
import { changePassword } from "../api/auth/changePassword";

export default function ChangePasswordPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isArabic = i18n.language === "ar";

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [isLoading, setIsLoading] = useState(false);

  const validations = {
    length: formData.newPassword.length >= 6,
    uppercase: /[A-Z]/.test(formData.newPassword),
    lowercase: /[a-z]/.test(formData.newPassword),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword),
    match:
      formData.newPassword === formData.confirmPassword &&
      formData.confirmPassword.length > 0,
  };

  const isFormValid =
    formData.currentPassword.length > 0 &&
    Object.values(validations).every(Boolean);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const pwData = {
      currentPassword: formData.currentPassword,
      newPassword: formData.newPassword,
    };

    setIsLoading(true);
    const { success, message } = await changePassword(pwData);
    setIsLoading(false);

    if (success) {
      toast.success(message);
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } else {
      toast.error(message);
    }
  };

  return (
    <div
      className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="w-full flex justify-start mb-6">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            {isArabic ? (
              <ArrowRight className="w-4 h-4" />
            ) : (
              <ArrowLeft className="w-4 h-4" />
            )}
            {t("changePassword.backToProfile")}
          </button>
        </div>
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
          <Lock className="h-8 w-8 text-orange-600" />
        </div>
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          {t("changePassword.title")}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 px-4">
          {t("changePassword.subtitle")}
        </p>
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white py-8 px-4 shadow-sm sm:rounded-xl sm:px-10 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="currentPassword"
                className="block text-sm font-medium text-gray-700"
              >
                {t("changePassword.currentPasswordLabel")}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="currentPassword"
                  name="currentPassword"
                  type={showPasswords.current ? "text" : "password"}
                  required
                  value={formData.currentPassword}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 ps-10 pe-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => toggleVisibility("current")}
                  className="absolute inset-y-0 inset-e-0 flex items-center pe-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPasswords.current ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-2"></div>

            <div>
              <label
                htmlFor="newPassword"
                className="block text-sm font-medium text-gray-700"
              >
                {t("changePassword.newPasswordLabel")}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="newPassword"
                  name="newPassword"
                  type={showPasswords.new ? "text" : "password"}
                  required
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 ps-10 pe-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => toggleVisibility("new")}
                  className="absolute inset-y-0 inset-e-0 flex items-center pe-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPasswords.new ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              <div className="mt-3 bg-gray-50 p-3 rounded-md text-xs border border-gray-100">
                <p className="font-semibold text-gray-700 mb-2">
                  {t("changePassword.passwordRules")}
                </p>
                <ul className="space-y-1">
                  <li
                    className={`flex items-center gap-2 ${validations.length ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.length} />{" "}
                    {t("changePassword.ruleLength")}
                  </li>
                  <li
                    className={`flex items-center gap-2 ${validations.uppercase ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.uppercase} />{" "}
                    {t("changePassword.ruleUpper")}
                  </li>
                  <li
                    className={`flex items-center gap-2 ${validations.lowercase ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.lowercase} />{" "}
                    {t("changePassword.ruleLower")}
                  </li>
                  <li
                    className={`flex items-center gap-2 ${validations.special ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.special} />{" "}
                    {t("changePassword.ruleSpecial")}
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700"
              >
                {t("changePassword.confirmPasswordLabel")}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPasswords.confirm ? "text" : "password"}
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`appearance-none block w-full px-3 py-2 ps-10 pe-10 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none sm:text-sm transition-colors ${
                    formData.confirmPassword.length > 0
                      ? validations.match
                        ? "border-green-500 focus:ring-green-500 focus:border-green-500"
                        : "border-red-300 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300 focus:ring-orange-500 focus:border-orange-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => toggleVisibility("confirm")}
                  className="absolute inset-y-0 inset-e-0 flex items-center pe-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPasswords.confirm ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {formData.confirmPassword.length > 0 && !validations.match && (
                <p className="mt-1 text-xs text-red-500">
                  {t("changePassword.passwordMismatch")}
                </p>
              )}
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
                    <span>{t("changePassword.submitting")}</span>
                  </>
                ) : (
                  <span>{t("changePassword.submitButton")}</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
