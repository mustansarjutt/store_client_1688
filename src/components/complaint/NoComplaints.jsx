import { useTranslation } from "react-i18next";
import { MessageSquare } from "lucide-react";

export default function NoComplaints() {
  const { t } = useTranslation();

  return (
    <div
      className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-12 text-center"
    >
      <div className="bg-orange-50 p-6 rounded-full mb-6 shadow-sm border border-orange-100">
        <MessageSquare className="w-16 h-16 text-orange-500" strokeWidth={1.5} />
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
        {t("noComplaints.title")}
      </h1>
      <p className="text-base sm:text-lg text-gray-500 max-w-md mx-auto">
        {t("noComplaints.subtitle")}
      </p>
    </div>
  );
}