import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/useEcomStore";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

const Category = () => {
  const {
    fetchproductData,
    productData,
    watchlist,
    removeFromWatchlist,
    addToWatchlist,
    addToCart,
    loadSession,
    currentUserData,
  } = useEcomStore();
  const [categoryTitle, setCategoryTitle] = useState([]);
  const [matchCategoryList, setMatchCategoryList] = useState([]);
  const [activeTab, setActiveTab] = useState("men's clothing");
  const [addedId, setAddedId] = useState(null);
  const navigate = useNavigate();

  const userId =
    currentUserData?.email || localStorage.getItem("Email") || null;

  useEffect(() => {
    loadSession();
    fetchproductData();
  }, []);

  useEffect(() => {
    if (productData?.length > 0) {
      const title = [...new Set(productData.map((obj) => obj?.category))];
      setCategoryTitle(title);
      const defaultCategory = productData.filter(
        (obj) => obj?.category === activeTab
      );
      setMatchCategoryList(defaultCategory);
    }
  }, [productData]);

  const handleOnActiveTab = (data) => {
    const newData = productData.filter((obj) => obj?.category === data);
    setActiveTab(data);
    setMatchCategoryList(newData);
  };

  const matchedUsers = watchlist.filter((item) => userId === item.userId);
  const isInWatchlist = (id) => matchedUsers.some((item) => item.id === id);

  const toggleWatchlist = (res) => {
    if (!userId) {
      navigate("/");
      return;
    }
    if (isInWatchlist(res.id)) {
      removeFromWatchlist(res.id, userId);
    } else {
      addToWatchlist(res, userId);
    }
  };

  const handleAddToCart = (res) => {
    if (!userId) {
      navigate("/");
      return;
    }
    addToCart(res, userId, 1);
    setAddedId(res.id);
    setTimeout(() => setAddedId(null), 800);
  };

  return (
    <>
      <Header />
      <div className="flex justify-center flex-col h-full">
        <div className="flex gap-2 sm:gap-3 p-3 sm:p-5 w-full bg-blue-500 justify-start sm:justify-center overflow-x-auto flex-nowrap sm:flex-wrap">
          {categoryTitle.map((obj) => (
            <button
              type="button"
              key={obj}
              className={`${
                activeTab === obj ? "bg-white" : "bg-blue-400 text-white"
              } px-3 sm:px-5 py-2 sm:py-3 shrink-0 sm:w-auto md:min-w-[10rem] rounded cursor-pointer text-sm sm:text-base whitespace-nowrap text-center`}
              onClick={() => handleOnActiveTab(obj)}
            >
              {obj}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-4 sm:p-5">
          {matchCategoryList.map((res) => (
            <div
              key={res.id}
              className="border border-gray-200 rounded-md hover:border-purple-600 transition-colors bg-white min-w-0"
            >
              <button
                type="button"
                className="block overflow-hidden w-full"
                onClick={() => {
                  localStorage.setItem("Clicked Item", res.id);
                  navigate("/products");
                }}
              >
                <img
                  src={res.image}
                  alt={res.title}
                  className="rounded-lg hover:scale-105 hover:rotate-1 transition-transform h-44 sm:h-52 w-auto max-w-full m-auto py-6 sm:py-8 object-contain"
                />
              </button>
              <div className="p-4">
                <h3 className="text-base sm:text-lg min-h-16 sm:min-h-20 break-words">
                  {res.title || "no description"}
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
                    fill={isInWatchlist(res.id) ? "currentColor" : "none"}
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
                  className={`btn-primary text-sm sm:text-base ${
                    addedId === res.id
                      ? "bg-orange-500"
                      : "bg-purple-600 hover:bg-purple-700"
                  }`}
                  onClick={() => handleAddToCart(res)}
                >
                  {addedId === res.id ? "Added" : "Add to cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Category;
