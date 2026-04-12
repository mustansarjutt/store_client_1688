import { useTranslation } from "react-i18next";
import NoComplaints from "./NoComplaints";
import ComplaintCard from "./ComplaintCard";
import ComplaintPaginator from "./ComplaintPaginator";

export default function ComplaintsList({
  complaintsResponse,
  onPageChange
}) {
  const { t } = useTranslation();
  const { data: complaints, meta } = complaintsResponse;

  return (
    <div
      className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          {t("complaintsPage.title")}
        </h2>
      </div>
      {!complaints || complaints.length === 0 ? (
        <NoComplaints />
      ) : (
        <div className="space-y-6">
          {complaints.map((complaint) => (
            <ComplaintCard complaint={complaint} key={complaint.id} />
          ))}
          {meta.totalPages > 1 && (
            <ComplaintPaginator meta={meta} onPageChange={onPageChange} />
          )}
        </div>
      )}
    </div>
  );
}
