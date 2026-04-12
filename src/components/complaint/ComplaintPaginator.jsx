import { useTranslation } from "react-i18next";

export default function ComplaintPaginator({ meta, onPageChange }) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 rounded-xl shadow-sm mt-8">
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            {t("complaintsPage.pageText", {
              current: meta.page,
              total: meta.totalPages,
            })}
          </p>
        </div>
        <div>
          <nav
            className="isolate inline-flex -space-x-px rtl:space-x-reverse rounded-md shadow-sm"
            aria-label="Pagination"
          >
            <button
              onClick={() => onPageChange(meta.page - 1)}
              disabled={meta.page === 1}
              className="relative inline-flex items-center rounded-l-md rtl:rounded-r-md rtl:rounded-l-none px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="sr-only">{t("complaintsPage.prev")}</span>
              <span className="px-2">{t("complaintsPage.prev")}</span>
            </button>
            <button
              onClick={() => onPageChange(meta.page + 1)}
              disabled={meta.page === meta.totalPages}
              className="relative inline-flex items-center rounded-r-md rtl:rounded-l-md rtl:rounded-r-none px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="sr-only">{t("complaintsPage.next")}</span>
              <span className="px-2">{t("complaintsPage.next")}</span>
            </button>
          </nav>
        </div>
      </div>
      <div className="flex flex-1 justify-between sm:hidden">
        <button
          onClick={() => onPageChange(meta.page - 1)}
          disabled={meta.page === 1}
          className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {t("complaintsPage.prev")}
        </button>
        <button
          onClick={() => onPageChange(meta.page + 1)}
          disabled={meta.page === meta.totalPages}
          className="relative ml-3 rtl:mr-3 rtl:ml-0 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {t("complaintsPage.next")}
        </button>
      </div>
    </div>
  );
}