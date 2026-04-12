import { Clock, CheckCircle, Package, Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ComplaintCard({ complaint }) {
  const { i18n, t } = useTranslation();

  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };

    return new Date(dateString).toLocaleDateString(i18n.language, options);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">
              {complaint.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(complaint.createdAt)}</span>
              </div>
              {complaint.orderId && (
                <div className="flex items-center gap-1.5">
                  <Package className="w-4 h-4" />
                  <span>
                    {t("complaintsPage.orderId")} {complaint.orderId}
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${
                complaint.status === "SOLVED"
                  ? "bg-green-100 text-green-800"
                  : "bg-orange-100 text-orange-800"
              }`}
            >
              {complaint.status === "SOLVED" ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <Clock className="w-4 h-4" />
              )}
              {t(`complaintsPage.${complaint.status}`)}
            </span>
          </div>
        </div>
        <div className="prose prose-sm max-w-none text-gray-700 mt-4 bg-gray-50 p-4 rounded-lg">
          <p className="whitespace-pre-wrap">{complaint.complaintDetail}</p>
        </div>
        {complaint.adminComment && (
          <div className="mt-4 pl-4 rtl:pl-0 rtl:pr-4 border-l-4 border-orange-500 rtl:border-l-0 rtl:border-r-4 bg-orange-50 p-4 rounded-r-lg rtl:rounded-l-lg rtl:rounded-r-none">
            <h4 className="text-sm font-bold text-orange-900 mb-1">
              {t("complaintsPage.adminReply")}
            </h4>
            <p className="text-sm text-orange-800 whitespace-pre-wrap">
              {complaint.adminComment}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
