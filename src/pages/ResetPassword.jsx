import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Lock,
  ShieldCheck,
  Loader2,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import CheckIcon from "../components/sign-up/CheckIcon";
import { useSelector, useDispatch } from "react-redux";
import { clearEmail } from "../features/temp/tempSlice";
import { resetPassword } from "../api/auth/resetPassword";
import { toast } from "react-hot-toast";

export default function ResetPassword() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inputRefs = useRef([]);

  const userEmail = useSelector((state) => state.temp.email);
  const dispatch = useDispatch();

  const validations = {
    length: formData.password.length >= 6,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password),
    match:
      formData.password === formData.confirmPassword &&
      formData.confirmPassword.length > 0,
    otpComplete: otp.every((digit) => digit !== ""),
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);
    if (element.value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6).split("");
    if (!/^\d+$/.test(pastedData.join(""))) return;
    const newOtp = [...otp];
    pastedData.forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);
    const focusIndex = pastedData.length < 6 ? pastedData.length : 5;
    inputRefs.current[focusIndex].focus();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const payload = {
      otp: otp.join(""),
      newPassword: formData.password,
      email: userEmail,
    };

    setIsLoading(true);
    const { success, message } = await resetPassword(payload);
    setIsLoading(false);

    if (success) {
      toast.success(message);
      dispatch(clearEmail());
      navigate("/sign-in", { replace: true });
    } else {
      toast.error(message);
    }
  };

  const isFormValid = Object.values(validations).every(Boolean);
  const isArabic = i18n.language === "ar";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
          <ShieldCheck className="h-8 w-8 text-orange-600" />
        </div>
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          {t("newPassword.title")}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600 px-4">
          {t("newPassword.subtitle")}
        </p>
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white py-8 px-4 shadow-sm sm:rounded-xl sm:px-10 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("newPassword.otpLabel")}
              </label>
              <div dir="ltr" className="flex justify-between gap-2 sm:gap-4">
                {otp.map((data, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    ref={(el) => (inputRefs.current[index] = el)}
                    value={data}
                    onChange={(e) => handleOtpChange(e.target, index)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    onPaste={handleOtpPaste}
                    className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold text-gray-900 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                  />
                ))}
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4"></div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                {t("newPassword.newPasswordLabel")}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-3 py-2 ps-10 pe-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-500 focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
              <div className="mt-3 bg-gray-50 p-3 rounded-md text-xs border border-gray-100">
                <p className="font-semibold text-gray-700 mb-2">
                  {t("newPassword.passwordRules")}
                </p>
                <ul className="space-y-1">
                  <li
                    className={`flex items-center gap-2 ${validations.length ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.length} />{" "}
                    {t("newPassword.ruleLength")}
                  </li>
                  <li
                    className={`flex items-center gap-2 ${validations.uppercase ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.uppercase} />{" "}
                    {t("newPassword.ruleUpper")}
                  </li>
                  <li
                    className={`flex items-center gap-2 ${validations.lowercase ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.lowercase} />{" "}
                    {t("newPassword.ruleLower")}
                  </li>
                  <li
                    className={`flex items-center gap-2 ${validations.special ? "text-green-600" : "text-gray-500"}`}
                  >
                    <CheckIcon isValid={validations.special} />{" "}
                    {t("newPassword.ruleSpecial")}
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700"
              >
                {t("newPassword.confirmPasswordLabel")}
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`appearance-none block w-full px-3 py-2 ps-10 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm ${
                    formData.confirmPassword.length > 0
                      ? validations.match
                        ? "border-green-500 focus:ring-green-500 focus:border-green-500"
                        : "border-red-300 focus:ring-red-500 focus:border-red-500"
                      : "border-gray-300"
                  }`}
                />
              </div>
              {formData.confirmPassword.length > 0 && !validations.match && (
                <p className="mt-1 text-xs text-red-500">
                  {t("newPassword.passwordMismatch")}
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
                    <span>{t("newPassword.submitting")}</span>
                  </>
                ) : (
                  <span>{t("newPassword.submitButton")}</span>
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
            {t("newPassword.backToLogin")}
          </Link>
        </div>
      </div>
    </div>
  );
}