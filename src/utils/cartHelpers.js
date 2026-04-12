export const calculateTotals = (items) => {
  let totalQuantity = 0;
  let totalPrice = 0;

  for (const item of items) {
    totalQuantity += item.quantity;
    totalPrice += item.price * item.quantity;
  }

  return { totalQuantity, totalPrice };
};

export const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem("cart-v1");

    if (!savedCart) return null;

    return JSON.parse(savedCart);
  } catch (error) {
    console.error("Failed to load cart:", error);
    return null;
  }
};