import { useState } from "react";
import { useTranslation } from "react-i18next";
import { User, Package, MapPin, LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import TabButton from "../components/user-profile/TabButton";
import ProfileTab from "../components/user-profile/ProfileTab";
import OrdersTab from "../components/user-profile/OrderTab";
import AddressesTab from "../components/user-profile/AddressTab";
import { logout } from "../features/auth/authSlice";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../api/auth/logout";

export default function UserProfile() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState("profile");

  const isArabic = i18n.language === 'ar';

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(isArabic ? 'ar-EG' : 'en-US', options);
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { success, message } = await logoutUser();

    if (success) {
      toast.success(message);
      dispatch(logout());
      navigate("/sign-in", { replace: true });
    } else {
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{t('profile.pageTitle')}</h1>
        </div>
        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64 shrink-0 flex flex-col">
            <nav className="flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
              <TabButton 
                active={activeTab === "profile"} 
                onClick={() => setActiveTab("profile")} 
                icon={<User className="w-5 h-5" />} 
                label={t('profile.tabProfile')} 
              />
              <TabButton 
                active={activeTab === "orders"} 
                onClick={() => setActiveTab("orders")} 
                icon={<Package className="w-5 h-5" />} 
                label={t('profile.tabOrders')} 
              />
              <TabButton 
                active={activeTab === "addresses"} 
                onClick={() => setActiveTab("addresses")} 
                icon={<MapPin className="w-5 h-5" />} 
                label={t('profile.tabAddresses')} 
              />
              
              <div className="hidden md:block h-px bg-gray-200 my-2"></div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap text-start text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
                {t('profile.logout')}
              </button>
            </nav>
          </aside>
          <main className="flex-1">
            {activeTab === "profile" && <ProfileTab formatDate={formatDate} />}
            {activeTab === "orders" && <OrdersTab formatDate={formatDate} isArabic={isArabic} />}
            {activeTab === "addresses" && <AddressesTab />}
          </main>
        </div>
      </div>
    </div>
  );
}