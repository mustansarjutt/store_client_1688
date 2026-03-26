import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { MapPin, Plus, Edit2, Trash2, CheckCircle } from "lucide-react";
import CustomLoader from "../common/CustomLoader";
import GenericError from "../common/GenericError";
import { getAllAddresses } from "../../api/address/getAllAddresses";
import AddAddressModal from "../address/AddAddressModal";
import { createAddress } from "../../api/address/createAddress";
import { deleteAddress } from "../../api/address/deleteAddress";
import { updateAddress } from "../../api/address/updateAddress";
import { makeDefault } from "../../api/address/makeDefault";
import { toast } from "react-hot-toast";

export default function AddressesTab() {
  const { t } = useTranslation();

  const [addresses, setAddresses] = useState([]);
  const [isFetching, setIsFetching] = useState(true);
  const [isError, setIsError] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [editingAddress, setEditingAddress] = useState(null);

  const handleEditClick = (address) => {
    setEditingAddress(address);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAddress(null);
  };

  const fetchAddresses = async () => {
    setIsFetching(true);
    const { success, data } = await getAllAddresses();
    setIsFetching(false);

    if (success) {
      const addresses = data.data;
      setAddresses(addresses);
    } else {
      setIsError(true);
    }
  };

  const handleSaveAddress = async (formData, setFormData) => {
    setIsSaving(true);

    let response;

    if (editingAddress) {
      const updateFormData = {
        type: formData.type,
        street: formData.street,
        country: formData.country,
        state: formData.state,
        city: formData.city,
        postalCode: formData.postalCode,
        isDefault: formData.isDefault,
      };
      response = await updateAddress(editingAddress.id, updateFormData);
    } else {
      response = await createAddress(formData);
    }

    const { success, message } = response;
    setIsSaving(false);

    if (success) {
      toast.success(message);
      setFormData({
        type: "HOME",
        street: "",
        country: "",
        state: "",
        city: "",
        postalCode: "",
        isDefault: false,
      });
      handleCloseModal();
      await fetchAddresses();
    } else {
      toast.error(message);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    const { success, message } = await deleteAddress(addressId);

    if (success) {
      toast.success(message);
      await fetchAddresses();
    } else {
      toast.error(message);
    }
  };

  const handleSetDefault = async (addressId) => {
    const { success, message } = await makeDefault(addressId);

    if (success) {
      toast.success(message);
      await fetchAddresses();
    } else {
      toast.error(message);
    }
  }

  useEffect(() => {
    fetchAddresses();
  }, []);

  if (isFetching) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {t("profile.savedAddresses")}
            </h2>
            {addresses.length > 0 && (
              <button
                className="flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
                onClick={() => setIsModalOpen(true)}
              >
                <Plus className="w-4 h-4" />
                {t("profile.addNew")}
              </button>
            )}
          </div>
          {addresses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center bg-gray-50 rounded-lg border border-dashed border-gray-200">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                {t("profile.noAddresses", "No saved addresses")}
              </h3>
              <p className="text-sm text-gray-500 mb-6 max-w-sm">
                {t(
                  "profile.noAddressesDesc",
                  "You haven't added any addresses yet. Add one now to make checkout faster.",
                )}
              </p>
              <button
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition-colors"
                onClick={() => setIsModalOpen(true)}
              >
                <Plus className="w-4 h-4" />
                {t("profile.addFirstAddress", "Add New Address")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className="relative p-5 border border-gray-200 rounded-lg flex flex-col items-start"
                >
                  {address.isDefault && (
                    <span className="absolute top-4 inset-e-4 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 rounded">
                      {t("profile.default")}
                    </span>
                  )}
                  <div className="flex items-center gap-2 text-gray-900 font-medium mb-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    {address.type}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{address.street}</p>
                  <p className="text-sm text-gray-600 mb-4">{address.city}</p>
                  <div className="mt-auto flex items-center gap-4 text-sm w-full pt-4 border-t border-gray-100">
                    <button
                      className="flex items-center gap-1 text-gray-600 hover:text-orange-600 transition-colors"
                      onClick={() => handleEditClick(address)}
                    >
                      <Edit2 className="w-3.5 h-3.5" /> {t("profile.edit")}
                    </button>
                    {!address.isDefault && (
                      <button
                        className="flex items-center gap-1 text-gray-600 hover:text-green-600 transition-colors"
                        onClick={() => handleSetDefault(address.id)}
                      >
                        <CheckCircle className="w-3.5 h-3.5" />{" "}
                        {t("profile.setAsDefault", "Set default")}
                      </button>
                    )}
                    <button
                      className="flex items-center gap-1 text-gray-600 hover:text-red-600 transition-colors ms-auto"
                      onClick={() => handleDeleteAddress(address.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" /> {t("profile.delete")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <AddAddressModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveAddress}
        isSaving={isSaving}
        initialData={editingAddress}
      />
    </>
  );
}
