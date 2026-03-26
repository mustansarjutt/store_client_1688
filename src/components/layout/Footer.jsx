import { useTranslation } from 'react-i18next';
import { ShieldCheck, ChevronRight } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-gray-300 font-sans mt-auto">
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-start">
              <h3 className="text-2xl font-bold text-white mb-2">{t('footer.newsletterTitle')}</h3>
              <p className="text-sm text-gray-400">{t('footer.newsletterDesc')}</p>
            </div>
            <form className="w-full lg:w-auto flex flex-col sm:flex-row max-w-lg lg:max-w-md gap-2">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors text-start"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-md transition-colors whitespace-nowrap"
              >
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">
                S
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                Source<span className="text-orange-500">Pro</span>
              </span>
            </a>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              {t('footer.brandDesc')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">{t('footer.customerCare')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.helpCenter')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.reportAbuse')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.submitDispute')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.policies')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">{t('footer.sourcing')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.rfq')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.readyToShip')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.wholesale')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.logistics')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">{t('footer.sellOnSourcePro')}</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.becomeSupplier')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.memberships')}</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">{t('footer.partnerProgram')}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">{t('footer.trustAndSecurity')}</h4>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-orange-500/50 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-orange-500">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-bold text-white text-sm">{t('footer.secureSourcing')}</span>
              </div>
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                {t('footer.secureDesc')}
              </p>
              <a href="#" className="text-xs text-orange-500 hover:text-orange-400 font-medium flex items-center gap-1 w-fit">
                {t('footer.learnMore')}
                <ChevronRight className="w-3 h-3 rtl:rotate-180" />
              </a>
            </div>
          </div>

        </div>
      </div>
      <div className="bg-gray-950 py-6 border-t border-gray-800">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
            <a href="#" className="hover:text-gray-300 transition-colors">{t('footer.terms')}</a>
            <a href="#" className="hover:text-gray-300 transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-gray-300 transition-colors">{t('footer.ip')}</a>
            <a href="#" className="hover:text-gray-300 transition-colors">{t('footer.cookies')}</a>
          </div>
          <p className="text-center md:text-end">
            &copy; {new Date().getFullYear()} SourcePro.com. {t('footer.allRightsReserved')}
          </p>
        </div>
      </div>
    </footer>
  );
}