import { useTranslation } from "react-i18next";
import { createContact } from "../../api/contact/createContact";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";

export default function ContactForm() {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    email: "",
    detail: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitContactForm = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    const { success, message } = await createContact(formData);
    setIsLoading(false);

    if (success) {
      toast.success(message);
      setFormData({
        title: "",
        email: "",
        detail: "",
      });
    } else {
      toast.error(message);
    }
  };

  const isFormValid =
    formData.title.length > 0 &&
    formData.detail.length > 0 &&
    formData.email.length > 0;

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        {t("contact.formHeader")}
      </h3>
      <form className="space-y-6" onSubmit={submitContactForm}>
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700"
          >
            {t("contact.titleLabel")}
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder={t("contact.titlePlaceholder")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-4 py-3 border"
            required
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            {t("contact.emailLabel")}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t("contact.emailPlaceholder")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-4 py-3 border"
            required
          />
        </div>
        <div>
          <label
            htmlFor="detail"
            className="block text-sm font-medium text-gray-700"
          >
            {t("contact.descLabel")}
          </label>
          <textarea
            id="detail"
            name="detail"
            value={formData.detail}
            onChange={handleChange}
            rows={5}
            placeholder={t("contact.descPlaceholder")}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm px-4 py-3 border resize-none"
            required
          />
        </div>
        <button
          type="submit"
          className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${isLoading || !isFormValid ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500"} hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors duration-200`}
          disabled={!isFormValid || isLoading}
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            t("contact.submitBtn")
          )}
        </button>
      </form>
    </div>
  );
}
