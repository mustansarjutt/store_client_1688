import { useTranslation } from "react-i18next";
import { X, Loader2 } from "lucide-react";

export default function AddComplaintForm({
  onCancel,
  onSave,
  isSaving,
  formData,
  setFormData,
}) {
  const { t } = useTranslation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-900">
          {t("addComplaint.modalTitle")}
        </h2>
        <button
          onClick={onCancel}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          aria-label={t("addComplaint.close")}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        <div>
          <label
            htmlFor="orderNumber"
            className="block text-sm font-medium text-gray-700"
          >
            {t("addComplaint.orderNumberLabel")}{" "}
            <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="orderNumber"
            name="orderNumber"
            required
            value={formData.orderId}
            onChange={handleChange}
            placeholder={t("addComplaint.orderIdPlaceholder")}
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-4 py-2.5 border"
          />
        </div>
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700"
          >
            {t("addComplaint.titleLabel")}{" "}
            <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder={t("addComplaint.titlePlaceholder")}
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-4 py-2.5 border"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            {t("addComplaint.emailLabel")}{" "}
            <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder={t("addComplaint.emailPlaceholder")}
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-4 py-2.5 border"
          />
        </div>
        <div>
          <label
            htmlFor="complaintDetail"
            className="block text-sm font-medium text-gray-700"
          >
            {t("addComplaint.descLabel")}{" "}
            <span className="text-red-500">*</span>
          </label>
          <textarea
            id="complaintDetail"
            name="complaintDetail"
            required
            rows={4}
            value={formData.complaintDetail}
            onChange={handleChange}
            placeholder={t("addComplaint.descPlaceholder")}
            className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-4 py-2.5 border resize-none"
          />
        </div>
        <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50"
          >
            {t("addComplaint.cancelBtn")}
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-orange-500 border border-transparent rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
          >
            {isSaving && (
              <Loader2 className="w-4 h-4 mr-2 rtl:ml-2 rtl:mr-0 animate-spin" />
            )}
            {isSaving
              ? t("addComplaint.savingBtn")
              : t("addComplaint.submitBtn")}
          </button>
        </div>
      </form>
    </div>
  );
}