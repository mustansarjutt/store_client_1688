import { useTranslation } from "react-i18next";

export default function OrderPagination({ meta, setPage }) {
  const { t } = useTranslation();
  
  return (
    <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-100">
      <span className="text-sm text-gray-500">
        {t("order.pageOf", {
          current: meta.page,
          total: meta.totalPages,
        })}
      </span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={meta.page === 1}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {t("order.prev")}
        </button>
        <button
          onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
          disabled={meta.page === meta.totalPages}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {t("order.next")}
        </button>
      </div>
    </div>
  );
}
