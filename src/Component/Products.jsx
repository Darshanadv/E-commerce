import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/useEcomStore";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const {
    fetchproductData,
    productData,
    addToCart,
    currentUserData,
    loadSession,
  } = useEcomStore();

  const navigate = useNavigate();
  const [productItem, setProductItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const clickedItem = localStorage.getItem("Clicked Item");

  const userId =
    currentUserData?.email || localStorage.getItem("Email") || null;

  useEffect(() => {
    loadSession();
    fetchproductData();
  }, []);

  useEffect(() => {
    if (productData.length === 0) return;

    if (!clickedItem) {
      navigate("/landing", { replace: true });
      return;
    }

    const matchProduct = productData.find(
      (product) => String(product.id) === String(clickedItem)
    );

    if (matchProduct) {
      setProductItem(matchProduct);
    } else {
      navigate("/landing", { replace: true });
    }
  }, [productData, clickedItem, navigate]);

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

  const handleAddToCart = () => {
    if (!userId) {
      navigate("/");
      return;
    }
    if (!productItem) return;

    addToCart(productItem, userId, quantity, getOrderingTime());
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
  };

  if (!productItem) {
    return (
      <>
        <Header />
        <main className="p-4 sm:p-5">
          <p className="text-gray-600">Loading product...</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="p-4 sm:p-5">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex items-center justify-center min-h-48 sm:min-h-64 bg-white rounded-lg p-4">
                <img
                  src={productItem.image}
                  alt={productItem.title}
                  className="max-h-64 sm:max-h-80 w-auto object-contain"
                />
              </div>
            </div>
            <div className="lg:col-span-2 min-w-0">
              <h1 className="text-xl sm:text-2xl pb-5 font-semibold break-words">
                {productItem.title}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center mb-6 gap-3 sm:justify-between">
                <div className="flex items-center flex-wrap gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      style={{
                        color:
                          productItem.rating?.rate >= star
                            ? "orange"
                            : "#d3d3d3",
                      }}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <div className="flex items-center gap-2 ml-1">
                    <h3 className="text-lg sm:text-xl font-semibold">
                      {productItem.rating?.rate}
                    </h3>
                    <span className="text-base text-gray-600">
                      ({productItem.rating?.count})
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">
                    {`Price: ${(productItem.price * quantity).toFixed(2)}£`}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between mb-8 sm:mb-10 p-3 rounded-xl bg-gray-200 gap-3">
                <label
                  htmlFor="quantity"
                  className="block font-bold text-base sm:text-xl shrink-0"
                >
                  Quantity
                </label>
                <input
                  type="number"
                  name="quantity"
                  id="quantity"
                  min={1}
                  value={quantity}
                  className="w-24 sm:w-32 h-10 focus:border-purple-500 focus:outline-none rounded text-lg bg-white px-3 sm:px-5"
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    setQuantity(value < 1 ? 1 : value);
                  }}
                />
              </div>
              <div className="flex justify-center">
                <button
                  type="button"
                  className={`btn-primary py-3 sm:py-4 text-base sm:text-lg flex justify-center w-full sm:w-48 rounded-xl mb-6 ${
                    added
                      ? "bg-orange-500"
                      : "bg-green-400 hover:bg-green-500"
                  }`}
                  onClick={handleAddToCart}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  {added ? "Added" : "Add to Cart"}
                </button>
              </div>

              <div className="text-gray-500 mb-6">
                <p className="block font-bold mb-3 sm:mb-5 text-base sm:text-xl">
                  Description :
                </p>
                <p className="text-base sm:text-xl break-words">
                  {productItem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Products;
