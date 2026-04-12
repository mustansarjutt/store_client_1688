import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next"
import { getAllAddresses } from "../../api/address/getAllAddresses";
import CustomLoader from "../common/CustomLoader";
import GenericError from "../common/GenericError";
import { Plus, MapPin, Phone } from "lucide-react";
import AddAddressModal from "../address/AddAddressModal";
import { createAddress } from "../../api/address/createAddress";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setCheckoutAddressContact } from "../../features/checkout/checkoutSlice";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function Step1Contact({ onNext }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [addresses, setAddresses] = useState(null);

  const { t } = useTranslation();

  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [contactAddressData, setContactAddressData] = useState({
    addressId: "",
    contactNumber: "",
  });

  const dispatch = useDispatch();

  const handleNext = () => {
    const selectedAddress = addresses.find(
      (address) => address.id === contactAddressData.addressId,
    );
    dispatch(
      setCheckoutAddressContact({
        address: selectedAddress,
        contactNumber: contactAddressData.contactNumber,
      }),
    );
    onNext();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactAddressData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (value) => {
    setContactAddressData((prev) => ({ ...prev, contactNumber: value }));
  };

  const fetchAddresses = async () => {
    setIsLoading(true);
    const { success, message: _message, data } = await getAllAddresses();
    setIsLoading(false);

    if (success) {
      setAddresses(data.data);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleSaveAddress = async (formData, setFormData) => {
    setIsSaving(true);
    const { success, message, data: _data } = await createAddress(formData);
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
      setIsAddressModalOpen(false);
      await fetchAddresses();
    } else {
      toast.error(message);
    }
  };

  if (isLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  const isFormValid =
    contactAddressData.contactNumber &&
    contactAddressData.contactNumber.length > 8 &&
    contactAddressData.addressId !== "";

  return (
    <>
      <div className="w-full max-w-3xl mx-auto bg-white shadow-sm border border-gray-400 rounded-2xl p-6 sm:p-10 my-4">
        <div className="mb-8 border-b border-gray-100 pb-5">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            {t("checkout.contactShipping", "Contact & Shipping")}
          </h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            {t("checkout.contactDesc", "Please provide your contact details and select a shipping address for this order.")}
          </p>
        </div>
        <div className="space-y-8">
          <div>
            <label
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2"
            >
              <Phone className="w-4 h-4 text-gray-500" />
              {t("checkout.contactNumber", "Contact Number")}
            </label>
            <div className="flex items-center w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm bg-gray-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500 transition-all">
              <PhoneInput
                international
                defaultCountry="US"
                value={contactAddressData.contactNumber}
                onChange={handlePhoneChange}
                className="w-full"
                numberInputProps={{className: "w-full bg-transparent outline-none ml-2 text-gray-800 placeholder-gray-400 sm:text-base"}}
              />
            </div>
          </div>
          <div className="bg-gray-50 p-5 sm:p-6 rounded-xl border border-gray-400">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <label
                htmlFor="address"
                className="flex items-center gap-2 text-sm font-semibold text-gray-700"
              >
                <MapPin className="w-4 h-4 text-gray-500" />
                {t("checkout.shippingAddress", "Shipping Address")}
              </label>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-orange-600 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-orange-500"
                onClick={() => setIsAddressModalOpen(true)}
              >
                <Plus className="w-4 h-4" />
                {t("checkout.addNewAddress", "Add New Address")}
              </button>
            </div>
            {addresses && addresses.length > 0 ? (
              <select
                name="addressId"
                id="address"
                value={contactAddressData.addressId}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all sm:text-base cursor-pointer appearance-none"
              >
                <option value="" disabled>
                  {t("checkout.selectAddressOpt", "-- Select an address --")}
                </option>
                {addresses.map((address) => (
                  <option value={address.id} key={address.id}>
                    {address.street}, {address.city ? `${address.city}, ` : ""}
                    {address.state}, {address.country} - {address.postalCode}
                  </option>
                ))}
              </select>
            ) : (
              <div className="text-center py-6 bg-white border border-dashed border-gray-300 rounded-xl">
                <p className="text-gray-500 text-sm">
                  {t("checkout.noAddressFound", "No saved addresses found.")}
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
          <button
            onClick={handleNext}
            disabled={!isFormValid}
            className={`px-8 py-3 rounded-xl font-semibold text-white transition-all shadow-sm
              ${
                isFormValid
                  ? "bg-orange-600 hover:bg-orange-700 hover:shadow-md active:scale-95"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
          >
            {t("checkout.nextStep", "Continue to Next Step")}
          </button>
        </div>
      </div>
      <AddAddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSave={handleSaveAddress}
        initialData={null}
        isSaving={isSaving}
      />
    </>
  );
}
