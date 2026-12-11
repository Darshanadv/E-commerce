import React, { useEffect, useState } from "react";
import Header from "./Header";
import useEcomStore from "../../store/useEcomStore";

const Profile = () => {
  const { data, fetchData, currentUserData, loadSession } = useEcomStore();

  const [userDetail, setUserDetail] = useState(null);

  useEffect(() => {
    loadSession();
    fetchData();
  }, []);

  useEffect(() => {
    if (currentUserData?.email) {
      setUserDetail(currentUserData);
      return;
    }

    if (data.length > 0) {
      const storedEmail = localStorage.getItem("Email");
      if (storedEmail) {
        const matchUser = data.find((user) => user.email === storedEmail);
        if (matchUser) {
          setUserDetail(matchUser);
        }
      }
    }
  }, [data, currentUserData]);

  return (
    <>
      <Header />

      <main className="p-4 sm:p-5">
        <div className="container w-full lg:w-2/3 xl:w-2/3 mx-auto">
          <div className="grid grid-cols-1 items-start gap-6">
            <div className="bg-white p-4 sm:p-5 rounded-lg shadow">
              <div className="mb-6">
                <h2 className="text-xl mb-5">Your Profile</h2>
                <div className="mb-4">
                  <input
                    value={userDetail?.username}
                    type="text"
                    name="name"
                    className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                  />
                </div>
                <div className="mb-4">
                  <input
                    placeholder="Your Email"
                    type="email"
                    name="email"
                    value={userDetail?.email}
                    className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                  />
                </div>
                <div className="mb-4">
                  <input
                    value={userDetail?.phone}
                    type="text"
                    name="phone"
                    className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                  />
                </div>
              </div>
              <div className="mb-6">
                <h2 className="text-xl mb-5">Billing Address</h2>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="mb-4 flex-1">
                    <input
                      value={userDetail?.address?.zipcode}
                      type="text"
                      name="billing_address_1"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                  <div className="mb-4 flex-1">
                    <input
                      value={userDetail?.address?.street}
                      type="text"
                      name="billing_address_2"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="mb-4 flex-1">
                    <input
                      value={userDetail?.address?.city}
                      type="text"
                      name="billing_city"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                  <div className="mb-4 flex-1">
                    <input
                      placeholder="State"
                      type="text"
                      name="billing_state"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="mb-4 flex-1">
                    <select
                      name="billing_country"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    >
                      <option value="">Country</option>
                      <option value="ge">Georgia</option>
                      <option value="de">Germany</option>
                      <option value="in">India</option>
                      <option value="us">United Kingdom</option>
                      <option value="uk">United States</option>
                    </select>
                  </div>
                  <div className="mb-4 flex-1">
                    <input
                      value={userDetail?.address?.zipcode}
                      type="text"
                      name="billing_zipcode"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                  <h2 className="text-xl">Shipping Address</h2>
                  <div className="flex items-center">
                    <input
                      id="sameAsBillingAddress"
                      type="checkbox"
                      className="mr-3 rounded border-gray-300 text-purple-500 focus:ring-purple-500"
                    />
                    <label htmlFor="sameAsBillingAddress">
                      Same as Billing
                    </label>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="mb-4 flex-1">
                    <input
                      placeholder="Address 1"
                      type="text"
                      name="shipping_address_1"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                  <div className="mb-4 flex-1">
                    <input
                      placeholder="Address 2"
                      type="text"
                      name="shipping_address_2"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="mb-4 flex-1">
                    <input
                      value={userDetail?.address?.city}
                      type="text"
                      name="shipping_city"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                  <div className="mb-4 flex-1">
                    <input
                      placeholder="State"
                      type="text"
                      name="shipping_state"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="mb-4 flex-1">
                    <select
                      name="shipping_country"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    >
                      <option value="">Country</option>
                      <option value="ge">Georgia</option>
                      <option value="de">Germany</option>
                      <option value="in">India</option>
                      <option value="us">United Kingdom</option>
                      <option value="uk">United States</option>
                    </select>
                  </div>
                  <div className="mb-4 flex-1">
                    <input
                      value={userDetail?.address?.zipcode}
                      type="text"
                      name="shipping_zipcode"
                      className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-2"
                    />
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn-primary bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 w-full"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Profile;
