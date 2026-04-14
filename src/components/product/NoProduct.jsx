import { useTranslation } from 'react-i18next';
import { PackageX } from 'lucide-react';

export default function NoProduct() {
  const { t, i18n } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full px-4 py-16 bg-gray-50">
      <div className="max-w-lg w-full flex flex-col items-center text-center bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-gray-100">
        <div className="bg-orange-50 p-5 rounded-full mb-6 ring-8 ring-orange-50/50">
          <PackageX className="w-16 h-16 text-orange-500" strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          {t('notProduct.title')}
        </h2>
        <p className="text-gray-500 text-base sm:text-lg mb-8 max-w-md leading-relaxed">
          {t('notProduct.description')}
        </p>
      </div>
    </div>
  );
}