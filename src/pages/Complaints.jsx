import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { getUserComplaints } from "../api/complaints/getUserComplaints";
import GenericError from "../components/common/GenericError";
import CustomLoader from "../components/common/CustomLoader";

export default function Complaints() {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [complaints, setComplaints] = useState(null);

  const fetchComplaints = async () => {
    setIsLoading(true);
    const { success, data } = await getUserComplaints();
    setIsLoading(false);

    if (success) {
      setComplaints(data.data);
    } else {
      setIsError(true);
    }
  }

  useEffect(() => {
    fetchComplaints();
  }, []);

  if (isLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div>

    </div>
  );
}