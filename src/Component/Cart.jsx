import React, { useEffect, useState } from "react";
import Header from "./Header";
import useEcomStore from "../../store/useEcomStore";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    watchlist,
    loadWatchlist,
    removeFromWatchlist,
    allCartItemOrderTime,
    addToMyOrder,
    removeAllFromWashList,
    currentUserData,
  } = useEcomStore();
  const navigate = useNavigate();

  //order timing functionality : start //

  const [currentTime, setCurrentTime] = useState();
  const [currentMonth, setCurrentMonth] = useState();
  const [currentDate, setCurrentDate] = useState();

  function update() {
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

    const currentDay = new Date();
    const currentMonthInNumber = currentDay.getMonth();

    const currentHour = String(currentDay.getHours()).padStart(2, "0"); // Ensures 2-digit format
    const currentMinute = String(currentDay.getMinutes()).padStart(2, "0");

    const currentTimefetched = `${currentHour}:${currentMinute}`;
    const currentMonthfetched = months[currentMonthInNumber];
    const currentDatefetched = currentDay.getDate();

    setCurrentTime(currentTimefetched);
    setCurrentMonth(currentMonthfetched);
    setCurrentDate(currentDatefetched);
  }

  const displayTime =
    currentMonth + " " + currentDate + "," + " " + currentTime;
  const orderingtime = displayTime;

  useEffect(() => {
    update();
  }, []);

  setInterval(() => {
    update();
  }, 100);

  //order timing functionality : End //

  const loggedinEmail = localStorage.getItem("Email");
  const [cartsData, setCartsData] = useState();
  const [loggedinPersonDetail, setLoggedinPersonDetail] = useState([]);

  useEffect(() => {
    const matchedUsers = watchlist.filter(
      (item) => loggedinEmail === item.userId
    );

    setLoggedinPersonDetail(matchedUsers);
  }, [watchlist, loggedinEmail]);

  const handleOnAddOrder = () => {
    // first sum of all price then multiple with qty
    const filterData = cartsData?.reduce(
      (sum, item) => sum + (item?.price || 0) * (Number(item?.quantity) || 0),
      0
    );

    // after sum, a new object created to sent to my order page for view
    const newData = {
      userId: currentUserData?.id,
      totalPrice: filterData,
      todayData: orderingtime,
    };

    if (filterData !== null && filterData !== undefined && filterData !== 0) {
      addToMyOrder(newData);
    } else {
      preventDefault();
    }

    //naviagte to order
    navigate("/orders");
    let userID = currentUserData?.id;
    removeAllFromWashList(userID); // remove all data from cart after navigate
  };

  useEffect(() => {
    if (watchlist?.length > 0) {
      const updatedData = watchlist?.filter(
        (obj) => obj?.userId === currentUserData?.id
      );
      setCartsData(updatedData);
    }
  }, [currentUserData, watchlist]);

  useEffect(() => {
    loadWatchlist();
  }, []);

  const removeFromCart = (id) => {
    const filterdCart = cartsData?.filter((obj) => obj?.id !== id);
    setCartsData(filterdCart);
    removeFromWatchlist(id);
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
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-full sm:w-auto"
              onClick={handleOnAddOrder}
            >
              Add to Your Order
            </button>
          </div>

          {cartsData?.map((item) => (
            <div key={item.id} className="bg-white p-3 sm:p-4 rounded-lg shadow mb-4">
              <div>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={item?.image}
                    className="w-28 sm:w-36 object-contain"
                    alt=""
                  />
                  <div className="flex flex-col justify-between w-full min-w-0">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-3">
                      <h3 className="break-words text-sm sm:text-base">
                        {item.description}
                      </h3>
                      <span className="text-lg font-semibold shrink-0">
                        £{(item.price * (item.quantity || 1)).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        Qty: {item.quantity ? item.quantity : 1}
                      </div>
                      <button
                        type="button"
                        className="text-purple-600 hover:text-purple-500"
                        onClick={() => removeFromCart(item?.id)}
                      >
                        Remove
                      </button>
                    </div>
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
