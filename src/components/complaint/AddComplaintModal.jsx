import { useState, useEffect } from "react";
import AddComplaintForm from "./AddComplaintForm";

export default function AddComplaintModal({
  isOpen,
  onClose,
  onSave,
  isSaving,
}) {
  const defaultFormState = {
    orderNumber: "",
    title: "",
    email: "",
    complaintDetail: "",
  };

  const [formData, setFormData] = useState(defaultFormState);

  useEffect(() => {
    if (!isOpen) {
      setFormData(defaultFormState);
    }
  }, [isOpen]);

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"
        onClick={!isSaving ? onClose : undefined}
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <AddComplaintForm
          onCancel={onClose}
          onSave={onSave}
          isSaving={isSaving}
          formData={formData}
          setFormData={setFormData}
        />
      </div>
    </div>
  );
}