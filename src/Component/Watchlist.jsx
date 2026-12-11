import React from "react";
import Header from "./Header";
import useEcomStore from "../../store/useEcomStore";
import { useEffect, useState } from "react";

const Watchlist = () => {
  const { loadWatchlist, watchlist, removeFromWatchlist } = useEcomStore();

  const loggedinEmail = localStorage.getItem("Email");

  const [loggedinPersonDetail, setLoggedinPersonDetail] = useState([]);

  useEffect(() => {
    loadWatchlist();
  }, []);

  useEffect(() => {
    const matchedUsers = watchlist.filter(
      (item) => loggedinEmail === item.userId
    );

    setLoggedinPersonDetail(matchedUsers);
  }, [watchlist, loggedinEmail]);

  return (
    <>
      <Header />

      <main className="p-4 sm:p-5">
        <div className="container w-full lg:w-2/3 xl:w-2/3 mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">Your Watchlist</h1>
          <div className="bg-white p-3 sm:p-4 rounded-lg shadow space-y-4">
            {loggedinPersonDetail.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-4 border-b border-gray-100 last:border-b-0 pb-4 last:pb-0"
              >
                <div className="shrink-0">
                  <img
                    src={item.image}
                    className="w-28 h-28 sm:w-36 sm:h-36 object-contain p-3 sm:p-5"
                    alt=""
                  />
                </div>
                <div className="w-full min-w-0">
                  <div className="flex flex-col justify-between gap-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="break-words text-sm sm:text-base">
                        {item.title}
                      </h3>
                      <span className="text-lg font-semibold">
                        £{item.price}
                      </span>
                    </div>
                    <div className="flex justify-start items-center">
                      <button
                        type="button"
                        className="text-purple-600 hover:text-purple-500"
                        onClick={() => removeFromWatchlist(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default Watchlist;
