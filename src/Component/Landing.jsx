import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/useEcomStore";
import Header from "./Header";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const {
    productData,
    fetchproductData,
    addToWatchlist,
    loadWatchlist,
    watchlist,
    removeFromWatchlist,
    data,
    fetchData,
  } = useEcomStore();
  const navigate = useNavigate();

  const [clickedItemId, setclickedItemId] = useState("");
  const [addToCart, setAddToCart] = useState("Add to Cart");

  const userId = localStorage.getItem("Email");

  const matchedUsers = watchlist.filter((item) => userId === item.userId);

  const isInWatchlist = (id) => matchedUsers.some((item) => item.id === id);

  const toggleWatchlist = (res) => {
    if (isInWatchlist(res.id)) {
      removeFromWatchlist(res.id);
    } else {
      addToWatchlist(res, userId);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchproductData();
  }, []);

  useEffect(() => {
    loadWatchlist();
  }, []);

  return (
    <div>
      <Header />

      <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-4 sm:p-5">
        {productData.map((res) => (
          <div
            key={res.id}
            className="border border-gray-200 rounded-md hover:border-purple-600 transition-colors bg-white min-w-0"
          >
            <a
              href="./../src/product.html"
              className="block overflow-hidden"
              onClick={(e) => {
                e.preventDefault();
                navigate("/products");
                setclickedItemId(res.id);
                localStorage.setItem("Clicked Item", res.id);
              }}
            >
              <img
                src={res.image}
                alt=""
                className="rounded-lg hover:scale-105 hover:rotate-1 transition-transform h-44 sm:h-52 w-auto max-w-full m-auto py-6 sm:py-8 object-contain"
              />
            </a>
            <div className="p-4">
              <h3 className="text-base sm:text-lg min-h-16 sm:min-h-20 break-words">
                <a href="./../src/product.html">
                  {res.title || "no description"}
                </a>
              </h3>
              <h5 className="font-bold">£{res.price}</h5>
            </div>
            <div className="flex justify-between items-center gap-2 py-3 px-4">
              <button
                type="button"
                className={`w-10 h-10 shrink-0 rounded-full border flex items-center justify-center ${
                  isInWatchlist(res.id)
                    ? "bg-purple-600 text-white"
                    : "border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white"
                } transition-colors`}
                onClick={() => toggleWatchlist(res)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="btn-primary bg-purple-600 hover:bg-purple-700 text-sm sm:text-base"
                onClick={addToCart}
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}

        {/* / Product Item */}
      </div>
    </div>
  );
};

export default Landing;
