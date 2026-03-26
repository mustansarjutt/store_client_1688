import { useState, useEffect } from "react";
import AddAddressForm from "./AddAddressForm";

export default function AddAddressModal({
  isOpen,
  onClose,
  onSave,
  isSaving,
  initialData,
}) {
  const defaultFormState = {
    type: "HOME",
    street: "",
    country: "",
    state: "",
    city: "",
    postalCode: "",
    isDefault: false,
  };

  const [formData, setFormData] = useState(defaultFormState);

  useEffect(() => {
    if (isOpen && initialData) {
      setFormData(initialData);
    } else if (!isOpen) {
      setFormData(defaultFormState);
    }
  }, [isOpen, initialData]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      dir="auto"
    >
      <div
        className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <AddAddressForm
          onCancel={onClose}
          onSave={onSave}
          isSaving={isSaving}
          formData={formData}
          setFormData={setFormData}
          isEditing={!!initialData}
        />
      </div>
    </div>
  );
}
