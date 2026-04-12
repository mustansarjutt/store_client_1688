import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Plus, MessageSquareWarning } from "lucide-react";
import { toast } from "react-hot-toast";
import { getUserComplaints } from "../api/complaints/getUserComplaints";
import { createComplaint } from "../api/complaints/createComplaint";
import GenericError from "../components/common/GenericError";
import CustomLoader from "../components/common/CustomLoader";
import ComplaintsList from "../components/complaint/ComplaintsList";
import AddComplaintModal from "../components/complaint/AddComplaintModal";

export default function Complaints() {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [complaintsData, setComplaintsData] = useState(null);
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalLoading, setIsModalLoading] = useState(false);

  const fetchComplaints = async () => {
    setIsLoading(true);
    const { success, data } = await getUserComplaints(page);
    setIsLoading(false);

    if (success) {
      setComplaintsData(data);
      setPage(data.meta.page);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [page]);

  const handleSubmitComplaint = async (complaintFormData) => {
    setIsModalLoading(true);
    const {
      success,
      message,
      data: _data,
    } = await createComplaint(complaintFormData);
    setIsModalLoading(false);

    if (success) {
      setIsModalOpen(false);
      toast.success(message);

      if (page === 1) {
        await fetchComplaints();
      } else {
        setPage(1);
      }
    } else {
      toast.error(message);
    }
  };

  if (isLoading && !complaintsData) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <MessageSquareWarning
                className="h-8 w-8 text-orange-500"
                strokeWidth={1.5}
              />
              {t("complaintsPage.title")}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              {t("complaintsPage.subtitle")}
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center px-5 py-3 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-200 w-full sm:w-auto"
          >
            <Plus className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
            {t("complaintsPage.newComplaintBtn")}
          </button>
        </div>
        <div className="relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-100">
          {isLoading && complaintsData && (
            <div className="absolute inset-0 z-10 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
            </div>
          )}
          <div className="p-6">
            <ComplaintsList
              complaintsResponse={complaintsData}
              onPageChange={setPage}
            />
          </div>
        </div>
        <AddComplaintModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          isSaving={isModalLoading}
          onSave={handleSubmitComplaint}
        />
      </div>
    </div>
  );
}