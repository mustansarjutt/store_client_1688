import { MailOpenIcon } from "lucide-react";
import NoComplaints from "./NoComplaints";

export default function ComplaintsList({ complaints }) {
  if (complaints.length === 0) return <NoComplaints />;

  return (
    <div className="min-h-screen bg-white">

    </div>
  );
}