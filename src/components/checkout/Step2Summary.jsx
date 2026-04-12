import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  MapPin,
  Phone,
  Mail,
  Package,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { createOrder } from "../../api/order/createOrder";
import { getCheckoutUrl } from "../../api/order/getCheckoutUrl";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { clearCart } from "../../features/cart/cartSlice";
import { clearCheckoutAddressContact } from "../../features/checkout/checkoutSlice";
import MissingCheckoutDetails from "./MissingCheckoutDetails";
import { useNavigate } from "react-router-dom";

export default function Step2Summary() {
  const userEmail = useSelector((state) => state.auth.user?.email);
  const userContact = useSelector((state) => state.checkout.contactNumber);
  const userAddress = useSelector((state) => state.checkout.address);
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const totalPrice = useSelector((state) => state.cart.totalPrice);

  const { t, i18n } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();

  const handleProceedToPayment = async () => {
    const items = cartItems.map((item) => ({
      variantId: item.id,
      quantity: item.quantity,
    }));

    const orderPayload = {
      shippingAddressId: userAddress.id,
      contactNumber: userContact,
      items,
    };

    setIsLoading(true);
    const { success, data } = await createOrder(orderPayload);

    let response = null;
    if (success) {
      response = await getCheckoutUrl(data.id);
      console.log(response);
    }
    setIsLoading(false);
    if (response && response?.success) {
      // This is pending -----
      dispatch(clearCart());
      dispatch(clearCheckoutAddressContact());
      window.location.href = response.data.paymentUrl;
    } else {
      toast.error(response.message);
    }
  };

  const isArabic = i18n.language === "ar";
  const formatPrice = (price) =>
    new Intl.NumberFormat(isArabic ? "ar-EG" : "en-EG", {
      style: "currency",
      currency: "EGP",
      maximumFractionDigits: 2,
    }).format(price || 0);

  if (!userAddress || !userContact) return <MissingCheckoutDetails />;

  return (
    <div className="w-full max-w-3xl mx-auto bg-white shadow-sm border border-gray-400 rounded-2xl p-6 sm:p-10 my-4">
      <div className="mb-8 border-b border-gray-100 pb-5">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{t("checkout.summaryTitle", "Order Summary")}</h1>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          {t(
            "checkout.summaryDesc",
            "Please check your details and order summary before proceeding to payment.",
          )}
        </p>
      </div>
      <div className="space-y-8">
        <div className="bg-gray-50 p-5 sm:p-6 rounded-xl border border-gray-400">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-500" />
            {t("checkout.deliveryInfo", "Delivery Information")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div className="space-y-2">
              <p className="font-semibold text-gray-700">
                {t("checkout.contactDetailSum", "Contact Details")}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400" /> {userEmail}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400" /> {userContact}
              </p>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-gray-700">
                {t("checkout.shippingAddress", "Shipping Address")}
              </p>
              <p>
                {userAddress.street}
                <br />
                {userAddress.city}, {userAddress.state} {userAddress.postalCode}
                <br />
                {userAddress.country}
              </p>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-500" />
            {t("checkout.orderItems", "Order Items")} ({totalQuantity})
          </h2>
          <div className="border border-gray-400 rounded-xl divide-y divide-gray-100 overflow-hidden">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center p-4 bg-white hover:bg-gray-50 transition-colors"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.nameEn}
                    className="h-full w-full object-cover object-center"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/150?text=No+Image";
                    }}
                  />
                </div>
                <div className="ml-4 flex flex-1 flex-col">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <h3 className="line-clamp-1">{item.nameEn}</h3>
                    <p className="ml-4">{formatPrice(item.price)}</p>
                  </div>
                  <p className="mt-1 text-sm text-gray-500 text-left">
                    {t("checkout.qty", "Qty:")} {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-orange-50 p-5 sm:p-6 rounded-xl border border-orange-100">
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex justify-between">
              <p>{t("checkout.subtotal", "Subtotal")}</p>
              <p className="font-medium text-gray-900">
                {formatPrice(totalPrice)}
              </p>
            </div>
            <div className="flex justify-between">
              <p>{t("checkout.shipping", "Shipping")}</p>
              <p className="font-medium text-green-600">
                Calculated at next step
              </p>
            </div>
            <div className="border-t border-orange-200 pt-3 mt-3 flex justify-between items-center">
              <p className="text-base font-bold text-gray-900">
                {t("checkout.total", "Total")}
              </p>
              <p className="text-xl font-bold text-orange-600">
                {formatPrice(totalPrice)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
        <button
          onClick={handleProceedToPayment}
          disabled={isLoading}
          className={`group flex items-center gap-2 px-8 py-3 ${isLoading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-600"} hover:bg-orange-700 text-white rounded-xl font-semibold transition-all shadow-sm hover:shadow-md active:scale-95`}
        >
          {isLoading ? (
            <>
              {t("checkout.paymentProcessing", "Processing..")}
              <Loader2 className="w-4 h-4 animate-spin" />
            </>
          ) : (
            <>
              {t("checkout.processToPayment", "Proceed to Payment")}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
