import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Camera, Calendar, Loader2, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { changeName } from "../../api/user/changeName";
import { uploadAvatar } from "../../api/user/updateAvatar";
import { toast } from "react-hot-toast";
import { getUser } from "../../api/user/getUser";
import CustomLoader from "../common/CustomLoader";
import GenericError from "../common/GenericError";

export default function ProfileTab({ formatDate }) {
  const { t } = useTranslation();
  const fileInputRef = useRef(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    avatar: "",
    createdAt: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    // if (file) {
    //   const imageUrl = URL.createObjectURL(file);
    //   setUserData((prev) => ({ ...prev, avatar: imageUrl }));
    // }

    const formData = new FormData();
    formData.append("avatar", file);

    const { success, message, data } = await uploadAvatar(formData);

    if (success) {
      toast.success(message);
      setUserData((prev) => ({ ...prev, avatar: data.avatar_url }));
    } else {
      toast.error(message);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    const payload = {
      firstName: userData.firstName,
      lastName: userData.lastName
    }

    setIsLoading(true);
    const { success, message } = await changeName(payload);
    setIsLoading(false);

    if (success) {
      toast.success(message);
    } else {
      toast.error(message);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      setIsFetching(true);
      const { success, data } = await getUser();
      setIsFetching(false);

      if (success) {
        const user = data.user;
        setUserData({
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          avatar: user.avatar,
          createdAt: user.createdAt
        });
      } else {
        setIsError(true);
      }
    }

    fetchUser();
  }, [userData.avatar]);

  if (isFetching) {
    return <CustomLoader />;
  }

  if (isError) {
    return <GenericError />;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {t("profile.personalInfo")}
          </h2>
          <form onSubmit={handleProfileUpdate}>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 pb-8 border-b border-gray-100">
              <div
                className="relative group cursor-pointer shrink-0"
                onClick={handleAvatarClick}
              >
                <div className="w-24 h-24 rounded-full bg-orange-100 border-4 border-white shadow-md flex items-center justify-center overflow-hidden">
                  {userData.avatar ? (
                    <img
                      src={userData.avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-bold text-orange-600">
                      {userData.firstName?.charAt(0)}
                      {userData.lastName?.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept="image/*"
                />
              </div>
              <div className="text-center sm:text-start flex-1 mt-2">
                <h3 className="text-2xl font-bold text-gray-900">
                  {userData.firstName} {userData.lastName}
                </h3>
                <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {t("profile.memberSince")} {formatDate(userData.createdAt)}
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t("profile.firstName")}
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={userData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t("profile.lastName")}
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={userData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t("profile.email")}
                </label>
                <input
                  type="email"
                  value={userData.email}
                  disabled
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed"
                />
                <p className="mt-1.5 text-xs text-gray-500">
                  {t("profile.emailHint")}
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors disabled:opacity-70"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {isLoading ? t("profile.saving") : t("profile.saveChanges")}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">
              {t("profile.security")}
            </h2>
            <p className="text-sm text-gray-500">{t("profile.securityHint")}</p>
          </div>
          <button
            onClick={() => navigate("/change-password")}
            className="flex items-center justify-center gap-2 px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
          >
            <Lock className="w-4 h-4" />
            {t("profile.changePassword")}
          </button>
        </div>
      </div>
    </div>
  );
}
