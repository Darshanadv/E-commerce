import React, { useEffect, useState } from "react";
import useEcomStore from "../../store/useEcomStore";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

const Category = () => {
  const {
    fetchproductData,
    productData,
    currentUserData,
    watchlist,
    removeFromWatchlist,
    addToWatchlist,
  } = useEcomStore();
  const [categoryTitle, setCategoryTitle] = useState();
  const [matchCategoryList, setMatchCategoryList] = useState();
  const [activeTab, setActiveTab] = useState("men's clothing");
  const navigate = useNavigate();

  useEffect(() => {
    fetchproductData();
  }, []);

  useEffect(() => {
    if (productData?.length > 0) {
      const title = [...new Set(productData.map((obj) => obj?.category))];
      setCategoryTitle(title);
      const defaultCategory = productData?.filter(
        (obj) => obj?.category === "men's clothing"
      );
      setMatchCategoryList(defaultCategory);
    }
  }, [productData]);

  const handleOnActiveTab = (data) => {
    const newData = productData?.filter((obj) => obj?.category === data);
    setActiveTab(data);
    setMatchCategoryList(newData);
  };

  const matchedUsers = watchlist.filter(
    (item) => currentUserData?.id === item.userId
  );

  const isInWatchlist = (id) => matchedUsers.some((item) => item.id === id);

  const toggleWatchlist = (res) => {
    if (isInWatchlist(res.id)) {
      removeFromWatchlist(res.id);
    } else {
      let userId = currentUserData?.id;
      addToWatchlist(res, userId);
    }
  };
  return (
    <>
      {" "}
      <Header />{" "}
      <div className="flex justify-center flex-col h-full">
        <div className="flex gap-2 sm:gap-3 p-3 sm:p-5 w-full bg-blue-500 justify-start sm:justify-center overflow-x-auto flex-nowrap sm:flex-wrap">
          {categoryTitle?.map((obj) => (
            <div
              key={obj}
              className={`${
                activeTab === obj ? "bg-white" : "bg-blue-400 text-white"
              } px-3 sm:px-5 py-2 sm:py-3 shrink-0 sm:w-auto md:min-w-[10rem] rounded cursor-pointer text-sm sm:text-base whitespace-nowrap text-center`}
              onClick={() => handleOnActiveTab(obj)}
            >
              {obj}
            </div>
          ))}
        </div>
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-4 sm:p-5">
          {matchCategoryList?.map((res) => (
            <div
              key={res.id}
              className="border border-1 border-gray-200 rounded-md hover:border-purple-600 transition-colors bg-white"
            >
              <a
                href="./../src/product.html"
                className="block overflow-hidden"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/products");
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
              <div className="flex justify-between py-3 px-4"></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Category;
