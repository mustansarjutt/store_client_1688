import ContactForm from "../components/contact/ContactForm";
import { useTranslation } from "react-i18next";
import { MapPin, Phone, Mail, Clock, PackageSearch } from "lucide-react";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div
      className="bg-gray-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            {t("contact.pageTitle")}
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            {t("contact.pageSubtitle")}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t("contact.infoTitle")}
              </h2>
              <dl className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="shrink-0 h-6 w-6 text-orange-500 mt-1" />
                  <div className="ml-3 rtl:mr-3 rtl:ml-0 text-base text-gray-500">
                    <p>{t("contact.addressLine1")}</p>
                    <p>{t("contact.addressLine2")}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="shrink-0 h-6 w-6 text-orange-500" />
                  <span className="ml-3 rtl:mr-3 rtl:ml-0 text-base text-gray-500">
                    {t("contact.phone")}
                  </span>
                </div>
                <div className="flex items-center">
                  <Mail className="shrink-0 h-6 w-6 text-orange-500" />
                  <span className="ml-3 rtl:mr-3 rtl:ml-0 text-base text-gray-500">
                    {t("contact.supportEmail")}
                  </span>
                </div>
              </dl>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg border border-orange-100">
              <div className="flex items-center mb-4">
                <PackageSearch className="h-6 w-6 text-orange-600" />
                <h3 className="ml-3 rtl:mr-3 rtl:ml-0 text-lg font-semibold text-orange-800">
                  {t("contact.sourcingTitle")}
                </h3>
              </div>
              <p className="text-sm text-orange-700">
                {t("contact.sourcingDesc")}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Clock className="h-5 w-5 text-orange-500 mr-2 rtl:ml-2 rtl:mr-0" />
                {t("contact.hoursTitle")}
              </h3>
              <p className="text-base text-gray-500">
                {t("contact.hoursWeekdays")}
              </p>
              <p className="text-base text-gray-500">
                {t("contact.hoursWeekend")}
              </p>
            </div>
          </div>
          <div className="lg:pl-8 rtl:lg:pr-8 rtl:lg:pl-0">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};