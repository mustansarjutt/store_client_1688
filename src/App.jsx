import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { toastOptions } from "./constants/common";
import { useEffect } from "react";
import { verifyToken } from "./api/auth/verifyToken";
import { useDispatch } from "react-redux";
import { logout, setCredentials } from "./features/auth/authSlice";

function App() {

  const dispatch = useDispatch();
  const location = useLocation();

  const hideLayoutRoutes = ["/sign-in", "/sign-up", "/reset-password", "/otp-verification", "/forgot-password"];
  const shouldHideLayout = hideLayoutRoutes.includes(location.pathname);

  useEffect(() => {
    const performVerification = async () => {
      const { success, data, token } = await verifyToken();

      if (success) {
        dispatch(setCredentials({
          user: data?.user,
          token
        }));
      } else {
        dispatch(logout());
      }
    }

    performVerification();
  }, []);

  return (
    <div>
      {!shouldHideLayout && <Header />}
      <Outlet />
      {!shouldHideLayout && <Footer />}
      <Toaster toastOptions={toastOptions} />
    </div>
  );
}

export default App;