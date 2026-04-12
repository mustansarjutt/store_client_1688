import { MailOpenIcon } from "lucide-react";

export default function NoComplaints() {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="">
        <MailOpenIcon />
        <h1>You have no Complaint</h1>
      </div>
    </div>
  );
}