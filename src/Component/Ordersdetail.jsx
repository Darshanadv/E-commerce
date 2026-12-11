import React from 'react'
import Header from './Header'

const Ordersdetail = () => {
  return (
    <>

    <Header />

  <main className="p-4 sm:p-5">
    <div className="container w-full lg:w-2/3 xl:w-2/3 mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">Order #1234 Details</h1>
      <div className="bg-white p-3 sm:p-4 rounded-md shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm sm:text-base">
            <tbody>
              <tr>
                <td className="font-bold py-1 pr-4 whitespace-nowrap">Order #</td>
                <td>1234</td>
              </tr>
              <tr>
                <td className="font-bold py-1 pr-4 whitespace-nowrap">Order Date</td>
                <td>May 3, 07:28PM</td>
              </tr>
              <tr>
                <td className="font-bold py-1 pr-4 whitespace-nowrap">Status</td>
                <td>
                  <span className="bg-emerald-500 text-white p-1 rounded">
                    Paid
                  </span>
                </td>
              </tr>
              <tr>
                <td className="font-bold py-1 pr-4 whitespace-nowrap">SubTotal</td>
                <td>$157</td>
              </tr>
            </tbody>
          </table>
        </div>
        <hr className="my-5" />
        <div className="space-y-3">
          {[1, 2, 3].map((key) => (
            <React.Fragment key={key}>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
                <div className="w-16 h-16 flex items-center justify-center border border-gray-300 shrink-0">
                  <img src="/src/img/1_1.jpg" alt="" className="max-w-full max-h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between pb-1 sm:pb-3">
                  <h3 className="break-words text-sm sm:text-base mb-2 sm:mb-4">
                    Logitech G502 HERO High Performance Wired Gaming Mouse, HERO 25K
                    Sensor, 25,600 DPI, RGB, Adjustable Weights, 11
                  </h3>
                </div>
                <div className="flex sm:flex-col justify-between sm:items-end pb-1 sm:pb-3 sm:w-32 shrink-0">
                  <div className="text-base sm:text-lg">$17.99</div>
                </div>
              </div>
              {key < 3 && <hr className="my-2" />}
            </React.Fragment>
          ))}
        </div>
        <div className="border-t border-gray-300 pt-4">
          <button
            type="submit"
            className="btn-primary bg-purple-600 hover:bg-purple-700 flex justify-center items-center w-full py-3 text-base sm:text-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              />
            </svg>
            Proceed to Pay
          </button>
        </div>
      </div>
    </div>
  </main>
</>

  )
}

export default Ordersdetail