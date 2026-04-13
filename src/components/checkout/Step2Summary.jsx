import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  MapPin,
  Phone,
  Mail,
  Package,
  ArrowRight,
  Loader2,
  ChevronRight,
} from "lucide-react";
import { createOrder } from "../../api/order/createOrder";
import { getCheckoutUrl } from "../../api/order/getCheckoutUrl";
import { toast } from "react-hot-toast";
import { useState } from "react";
import MissingCheckoutDetails from "./MissingCheckoutDetails";

export default function Step2Summary() {
  const userEmail = useSelector((state) => state.auth.user?.email);
  const userContact = useSelector((state) => state.checkout.contactNumber);
  const userAddress = useSelector((state) => state.checkout.address);
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const totalPrice = useSelector((state) => state.cart.totalPrice);

  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [isLoading, setIsLoading] = useState(false);

  const handleProceedToPayment = async () => {
    const items = cartItems.map((item) => ({
      variantId: item.variantId,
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
    }
    setIsLoading(false);
    if (response && response?.success) {
      window.location.href = response.data.paymentUrl;
    } else {
      toast.error(response?.message || "Payment initialization failed");
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat(isArabic ? "ar-EG" : "en-EG", {
      style: "currency",
      currency: "EGP",
      maximumFractionDigits: 2,
    }).format(price || 0);

  if (!userAddress || !userContact) return <MissingCheckoutDetails />;

  return (
    <div className="w-full max-w-4xl mx-auto my-8 px-4 sm:px-0">
      <div className="bg-white shadow-xl shadow-gray-200/50 border border-gray-100 rounded-3xl overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-8 sm:px-10 border-b border-gray-100">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            {t("checkout.summaryTitle", "Order Summary")}
          </h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base leading-relaxed">
            {t(
              "checkout.summaryDesc",
              "Review your order details and delivery address before finalizing your purchase.",
            )}
          </p>
        </div>
        <div className="p-6 sm:p-10 space-y-10">
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-600" />
                {t("checkout.deliveryInfo", "Delivery Information")}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-gray-200 bg-white shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  {t("checkout.contactDetailSum", "Contact Details")}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <Mail className="w-4 h-4 text-gray-500" />
                    </div>
                    <span className="text-sm font-medium truncate">
                      {userEmail}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <Phone className="w-4 h-4 text-gray-500" />
                    </div>
                    <span className="text-sm font-medium">{userContact}</span>
                  </div>
                </div>
              </div>
              <div className="p-5 rounded-2xl border border-gray-200 bg-white shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  {t("checkout.shippingAddress", "Shipping Address")}
                </p>
                <div className="flex gap-3">
                  <div className="p-2 bg-gray-50 rounded-lg h-fit">
                    <MapPin className="w-4 h-4 text-gray-500" />
                  </div>
                  <address className="not-italic text-sm text-gray-700 font-medium leading-6">
                    {userAddress.street} <br />
                    {userAddress.city}, {userAddress.state}{" "}
                    {userAddress.postalCode} <br />
                    <span className="text-gray-900 font-bold">
                      {userAddress.country}
                    </span>
                  </address>
                </div>
              </div>
            </div>
          </section>
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
              <Package className="w-5 h-5 text-orange-600" />
              {t("checkout.orderItems", "Order Items")}
              <span className="ml-1 text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                {totalQuantity}
              </span>
            </h2>
            <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center p-4 sm:p-5 bg-white hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                      <img
                        src={item.image}
                        alt={isArabic ? item.nameAr : item.nameEn}
                        className="h-full w-full object-contain"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/150?text=No+Image";
                        }}
                      />
                    </div>
                    <div className={`flex-1 ${isArabic ? "mr-5" : "ml-5"}`}>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <h3 className="text-base font-bold text-gray-900 line-clamp-1">
                          {isArabic ? item.nameAr : item.nameEn}
                        </h3>
                        <p className="text-base font-black text-gray-900">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center gap-4">
                        <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                          {t("checkout.qty", "Qty")}: {item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <div className="bg-orange-50/50 p-6 sm:p-8 rounded-3xl border border-orange-100">
            <div className="space-y-4">
              <div className="flex justify-between text-gray-600 font-medium">
                <p>{t("checkout.subtotal", "Subtotal")}</p>
                <p className="text-gray-900">{formatPrice(totalPrice)}</p>
              </div>
              <div className="flex justify-between text-gray-600 font-medium">
                <p>{t("checkout.shipping", "Shipping")}</p>
                <p className="text-green-600 font-bold italic text-sm">
                  {t("checkout.calculatedLater", "Calculated at next step")}
                </p>
              </div>
              <div className="pt-5 border-t border-orange-200 flex justify-between items-center">
                <div>
                  <p className="text-base font-bold text-gray-900">
                    {t("checkout.total", "Total Amount")}
                  </p>
                  <p className="text-xs text-orange-600/70 font-medium">
                    {t(
                      "checkout.taxInclusive",
                      "VAT included where applicable",
                    )}
                  </p>
                </div>
                <p className="text-3xl font-black text-orange-600 tracking-tight">
                  {formatPrice(totalPrice)}
                </p>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-gray-100">
            <button
              onClick={handleProceedToPayment}
              disabled={isLoading}
              className={`w-full group flex items-center justify-center gap-3 px-8 py-4 text-lg font-bold text-white rounded-2xl transition-all shadow-lg shadow-orange-200 
                ${
                  isLoading
                    ? "bg-orange-400 cursor-not-allowed"
                    : "bg-orange-600 hover:bg-orange-700 active:scale-[0.98] hover:shadow-orange-300"
                }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  {t("checkout.paymentProcessing", "Processing Order...")}
                </>
              ) : (
                <>
                  {t("checkout.processToPayment", "Proceed to Payment")}
                  <ArrowRight
                    className={`w-6 h-6 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1`}
                  />
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-400 mt-4 italic">
              {t(
                "checkout.securePayment",
                "You will be redirected to a secure payment gateway.",
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}