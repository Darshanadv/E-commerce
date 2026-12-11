import React, { useEffect, useMemo } from "react";
import Header from "./Header";
import useEcomStore from "../../store/useEcomStore";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const { loadSession, myOrder, currentUserData } = useEcomStore();
  const navigate = useNavigate();

  const userId =
    currentUserData?.email || localStorage.getItem("Email") || null;

  useEffect(() => {
    loadSession();
  }, []);

  const myCurrentOrder = useMemo(
    () => myOrder.filter((item) => item?.userId === userId),
    [myOrder, userId]
  );

  return (
    <>
      <Header />

      <main className="p-4 sm:p-5">
        <div className="container w-full lg:w-2/3 xl:w-2/3 mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6">My Orders</h1>
          <div className="bg-white p-3 rounded-md shadow-md overflow-x-auto">
            {myCurrentOrder.length === 0 ? (
              <p className="text-gray-600">No orders yet.</p>
            ) : (
              <table className="table-auto w-full min-w-[320px] text-sm sm:text-base">
                <thead className="border-b-2">
                  <tr className="text-left">
                    <th className="py-2 pr-3">Id</th>
                    <th className="py-2 pr-3">Order date</th>
                    <th className="py-2">Total price</th>
                  </tr>
                </thead>
                <tbody>
                  {myCurrentOrder.map((item, index) => (
                    <tr key={item.id || `${item.userId}-${index}`} className="border-b">
                      <td className="py-3 pr-3">
                        <button
                          type="button"
                          className="text-purple-600 hover:text-purple-500"
                          onClick={() => navigate("/ordersdetail")}
                        >
                          {index + 1}
                        </button>
                      </td>
                      <td className="py-3 pr-3 whitespace-nowrap">
                        {item?.todayData}
                      </td>
                      <td className="py-3">
                        £{Number(item?.totalPrice || 0).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default Orders;
