import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  Save,
  X,
  MapPin,
  Building,
  Briefcase,
  CreditCard,
  Truck,
  Loader2,
} from "lucide-react";
import { Country, State, City } from "country-state-city";

export default function AddAddressForm({
  onCancel,
  onSave,
  isSaving,
  formData,
  setFormData,
  isEditing,
}) {
  const { t } = useTranslation();

  const addressTypes = [
    {
      value: "HOME",
      icon: MapPin,
      label: t("addressForm.typeHome", "Home")
    },
    {
      value: "WORK",
      icon: Briefcase,
      label: t("addressForm.typeWork", "Work"),
    },
    {
      value: "SHIPPING",
      icon: Truck,
      label: t("addressForm.typeShipping", "Shipping"),
    },
    {
      value: "BILLING",
      icon: CreditCard,
      label: t("addressForm.typeBilling", "Billing"),
    },
    {
      value: "OTHER",
      icon: Building,
      label: t("addressForm.typeOther", "Other"),
    },
  ];

  const [selectedCountryCode, setSelectedCountryCode] = useState("");
  const [selectedStateCode, setSelectedStateCode] = useState("");

  const countries = useMemo(() => Country.getAllCountries(), []);

  useEffect(() => {
    if (formData?.country) {
      const country = countries.find((c) => c.name === formData.country);
      setSelectedCountryCode(country ? country.isoCode : "");
    } else {
      setSelectedCountryCode("");
    }
  }, [formData?.country, countries]);

  useEffect(() => {
    if (selectedCountryCode && formData?.state) {
      const states = State.getStatesOfCountry(selectedCountryCode);
      const state = states.find((s) => s.name === formData.state);
      setSelectedStateCode(state ? state.isoCode : "");
    } else {
      setSelectedStateCode("");
    }
  }, [formData?.state, selectedCountryCode]);

  const availableStates = useMemo(() => {
    if (!selectedCountryCode) return [];
    return State.getStatesOfCountry(selectedCountryCode);
  }, [selectedCountryCode]);

  const availableCities = useMemo(() => {
    if (!selectedCountryCode || !selectedStateCode) return [];
    return City.getCitiesOfState(selectedCountryCode, selectedStateCode);
  }, [selectedCountryCode, selectedStateCode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCountryChange = (e) => {
    const isoCode = e.target.value;
    const countryData = countries.find((c) => c.isoCode === isoCode);

    setSelectedCountryCode(isoCode);
    setSelectedStateCode("");

    setFormData((prev) => ({
      ...prev,
      country: countryData ? countryData.name : "",
      state: "",
      city: "",
    }));
  };

  const handleStateChange = (e) => {
    const isoCode = e.target.value;
    const stateData = availableStates.find((s) => s.isoCode === isoCode);

    setSelectedStateCode(isoCode);

    setFormData((prev) => ({
      ...prev,
      state: stateData ? stateData.name : "",
      city: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave(formData, setFormData);
  };

  if (!formData) return null;

  return (
    <div className="bg-white p-6 sm:p-8" dir="auto">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900">
          {isEditing
            ? t("addressForm.editTitle", "Edit Address")
            : t("addressForm.title", "Add New Address")}
        </h2>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t("addressForm.addressType", "Address Type")}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {addressTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = formData.type === type.value;
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: type.value })}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border text-sm font-medium transition-all ${
                    isSelected
                      ? "border-orange-600 bg-orange-50 text-orange-700"
                      : "border-gray-200 bg-white text-gray-600 hover:border-orange-200 hover:bg-orange-50/50"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 mb-1.5 ${isSelected ? "text-orange-600" : "text-gray-400"}`}
                  />
                  {type.label}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            {t("addressForm.street", "Street Address")}
          </label>
          <input
            type="text"
            name="street"
            required
            value={formData.street}
            onChange={handleChange}
            placeholder={t(
              "addressForm.streetPlaceholder",
              "e.g. House 123, Street 4, Sector F-8/4",
            )}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t("addressForm.country", "Country")}
            </label>
            <select
              required
              value={selectedCountryCode}
              onChange={handleCountryChange}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-white"
            >
              <option value="">
                {t("addressForm.selectCountry", "Select Country")}
              </option>
              {countries.map((country) => (
                <option key={country.isoCode} value={country.isoCode}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t("addressForm.state", "State / Province")}
            </label>
            {availableStates.length > 0 ? (
              <select
                required
                disabled={!selectedCountryCode}
                value={selectedStateCode}
                onChange={handleStateChange}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-white disabled:bg-gray-50 disabled:text-gray-400"
              >
                <option value="">
                  {t("addressForm.selectState", "Select State")}
                </option>
                {availableStates.map((state) => (
                  <option key={state.isoCode} value={state.isoCode}>
                    {state.name}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                name="state"
                required
                disabled={!selectedCountryCode}
                value={formData.state}
                onChange={handleChange}
                placeholder={t("addressForm.enterState", "Enter State")}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all disabled:bg-gray-50 disabled:text-gray-400"
              />
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t("addressForm.city", "City")}
            </label>
            {availableCities.length > 0 ? (
              <select
                name="city"
                required
                disabled={!selectedStateCode}
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all bg-white disabled:bg-gray-50 disabled:text-gray-400"
              >
                <option value="">
                  {t("addressForm.selectCity", "Select City")}
                </option>
                {availableCities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                name="city"
                required
                disabled={!formData.state && availableStates.length > 0}
                value={formData.city}
                onChange={handleChange}
                placeholder={t("addressForm.enterCity", "Enter City")}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all disabled:bg-gray-50 disabled:text-gray-400"
              />
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              {t("addressForm.postalCode", "Postal / Zip Code")}
            </label>
            <input
              type="text"
              name="postalCode"
              required
              value={formData.postalCode}
              onChange={handleChange}
              placeholder="e.g. 44000"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-600 focus:border-orange-600 outline-none transition-all"
            />
          </div>
        </div>
        <div className="flex items-center pt-2">
          <input
            type="checkbox"
            id="isDefault"
            name="isDefault"
            checked={formData.isDefault}
            onChange={handleChange}
            className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-600 cursor-pointer"
          />
          <label
            htmlFor="isDefault"
            className="ms-3 text-sm font-medium text-gray-700 cursor-pointer"
          >
            {t("addressForm.setAsDefault", "Set as default address")}
          </label>
        </div>
        <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isSaving}
              className={`px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                isSaving ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              {t("common.cancel", "Cancel")}
            </button>
          )}
          <button
            type="submit"
            disabled={isSaving}
            className={`flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white ${
              isSaving
                ? "bg-orange-500 cursor-not-allowed"
                : "bg-orange-600 cursor-pointer"
            } rounded-lg hover:bg-orange-700 transition-colors shadow-sm`}
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t("common.saving", "Saving...")}
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {isEditing
                  ? t("common.update", "Update Address")
                  : t("common.save", "Save Address")}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
