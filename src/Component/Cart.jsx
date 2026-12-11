import React, { useEffect, useMemo } from "react";
import Header from "./Header";
import useEcomStore from "../../store/useEcomStore";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    loadSession,
    removeFromCart,
    addToMyOrder,
    clearUserCart,
    currentUserData,
  } = useEcomStore();
  const navigate = useNavigate();

  const userId =
    currentUserData?.email || localStorage.getItem("Email") || null;

  useEffect(() => {
    loadSession();
  }, []);

  const cartsData = useMemo(
    () => cart.filter((item) => item.userId === userId),
    [cart, userId]
  );

  const getOrderingTime = () => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const now = new Date();
    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    return `${months[now.getMonth()]} ${now.getDate()}, ${hour}:${minute}`;
  };

  const handleOnAddOrder = () => {
    if (!userId) {
      navigate("/");
      return;
    }

    const totalPrice = cartsData.reduce(
      (sum, item) =>
        sum + (item?.price || 0) * (Number(item?.quantity) || 1),
      0
    );

    if (!totalPrice) {
      return;
    }

    addToMyOrder({
      userId,
      totalPrice,
      todayData: getOrderingTime(),
      id: `${userId}-${Date.now()}`,
    });
    clearUserCart(userId);
    navigate("/orders");
  };

  return (
    <>
      <Header />

      <main className="p-4 sm:p-5">
        <div className="container w-full lg:w-2/3 xl:w-2/3 mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold">Your Cart Items</h1>
            <button
              type="button"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-full sm:w-auto disabled:opacity-50"
              onClick={handleOnAddOrder}
              disabled={cartsData.length === 0}
            >
              Add to Your Order
            </button>
          </div>

          {cartsData.length === 0 && (
            <p className="text-gray-600">Your cart is empty.</p>
          )}

          {cartsData.map((item) => (
            <div
              key={`${item.userId}-${item.id}`}
              className="bg-white p-3 sm:p-4 rounded-lg shadow mb-4"
            >
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={item?.image}
                  className="w-28 sm:w-36 object-contain"
                  alt={item?.title || ""}
                />
                <div className="flex flex-col justify-between w-full min-w-0">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-3">
                    <h3 className="break-words text-sm sm:text-base">
                      {item.title || item.description}
                    </h3>
                    <span className="text-lg font-semibold shrink-0">
                      £
                      {(
                        item.price * (Number(item.quantity) || 1)
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>Qty: {item.quantity ? item.quantity : 1}</div>
                    <button
                      type="button"
                      className="text-purple-600 hover:text-purple-500"
                      onClick={() => removeFromCart(item.id, userId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default Cart;
