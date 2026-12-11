import React, { useEffect, useState } from "react";
import Header from "./Header";
import useEcomStore from "../../store/useEcomStore";

const Orders = () => {
  const [testDate, setTestDate] = useState("test Date");
  const [testTotalPrice, setTestTotalPricec] = useState("test Totalprice");

  const { watchlist, loadWatchlist, myOrder, currentUserData } = useEcomStore();
  const [myCurrentOrder, setMyCurrentOrder] = useState();
  const loggedinEmail = localStorage.getItem("Email");

  const [loggedinPersonDetail, setLoggedinPersonDetail] = useState([]);

  useEffect(() => {
    const matchedUsers = watchlist.filter(
      (item) => loggedinEmail === item.userId
    );

    setLoggedinPersonDetail(matchedUsers);
  }, [watchlist, loggedinEmail]);

  useEffect(() => {
    loadWatchlist();
  }, []);

  useEffect(() => {
    if (myOrder?.length > 0) {
      const filterOrder = myOrder?.filter(
        (obj) => obj?.userId === currentUserData?.id
      );
      setMyCurrentOrder(filterOrder);
    }
  }, [myOrder, currentUserData]);

  return (
    <>
      <Header />

      <main className="p-4 sm:p-5">
        <div className="container w-full lg:w-2/3 xl:w-2/3 mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">My Orders</h1>
          <div className="bg-white p-3 rounded-md shadow-md overflow-x-auto">
            <table className="table-auto w-full min-w-[320px] text-sm sm:text-base">
              <thead className="border-b-2">
                <tr className="text-left">
                  <th className="py-2 pr-3">Id</th>
                  <th className="py-2 pr-3">Order date</th>
                  <th className="py-2">Total price</th>
                </tr>
              </thead>
              <tbody>
                {myCurrentOrder?.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 pr-3">
                      <a
                        href="/src/order-details.html"
                        className="text-purple-600 hover:text-purple-500"
                      >
                        {index + 1}
                      </a>
                    </td>
                    <td className="py-3 pr-3 whitespace-nowrap">
                      {item?.todayData}
                    </td>
                    <td className="py-3">
                      £{item?.totalPrice?.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  );
};

export default Orders;
