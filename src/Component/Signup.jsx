import React from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <main className="p-4 sm:p-5">
      <form
        className="w-full max-w-[400px] mx-auto p-4 sm:p-6 my-8 sm:my-16"
        onSubmit={(e) => e.preventDefault()}
      >
        <h2 className="text-2xl font-semibold text-center mb-4">
          Create an account
        </h2>
        <p className="text-center text-gray-500 mb-3">
          or{" "}
          <Link
            to="/"
            className="text-sm text-purple-700 hover:text-purple-600"
          >
            login with existing account
          </Link>
        </p>
        <div className="mb-4">
          <input
            placeholder="Your name"
            type="text"
            name="name"
            className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-3"
          />
        </div>
        <div className="mb-4">
          <input
            placeholder="Your Email"
            type="email"
            name="email"
            className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-3"
          />
        </div>
        <div className="mb-4">
          <input
            placeholder="Password"
            type="password"
            name="password"
            className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-3"
          />
        </div>
        <div className="mb-4">
          <input
            placeholder="Repeat Password"
            type="password"
            name="repeatPassword"
            className="border border-gray-300 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full p-3"
          />
        </div>
        <button
          type="submit"
          className="btn-primary bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 w-full p-3"
        >
          Signup
        </button>
      </form>
    </main>
  );
};

export default Signup;
