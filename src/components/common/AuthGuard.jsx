import { useSelector } from "react-redux";
import Unauthorized from "./UnAuthorized";

export default function AuthGuard({ children }) {
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);

  if (!isAuthenticated) {
    return <Unauthorized />;
  }

  return children;
}