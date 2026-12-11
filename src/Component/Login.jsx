import React, { useEffect, useState } from "react";
import useEcomStore from "./../../store/useEcomStore";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { data, fetchData, getCurrentUserData, loadSession } = useEcomStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checkIn, setCheckIn] = useState(false);
  const [credentialmessage, setCredentialMessage] = useState(true);
  const [restoring, setRestoring] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const restoreSession = async () => {
      const users = await fetchData();
      loadSession();

      const storedEmail = localStorage.getItem("Email");
      const storedPassword = localStorage.getItem("Password");
      let storedUser = null;
      try {
        storedUser = JSON.parse(
          localStorage.getItem("currentUserData") || "null"
        );
      } catch {
        storedUser = null;
      }

      if (storedEmail && Array.isArray(users)) {
        let user = null;

        if (storedPassword) {
          user = users.find(
            (u) => u.email === storedEmail && u.password === storedPassword
          );
        } else if (storedUser?.email === storedEmail) {
          user = users.find((u) => u.email === storedEmail) || storedUser;
        }

        if (user) {
          getCurrentUserData(user);
          navigate("/landing", { replace: true });
          return;
        }

        localStorage.removeItem("Email");
        localStorage.removeItem("Password");
        localStorage.removeItem("currentUserData");
      }

      setRestoring(false);
    };

    restoreSession();
  }, []);

  const login = () => {
    if (!data || data.length === 0) {
      return;
    }

    const user = data.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      getCurrentUserData(user);
      setCredentialMessage(true);

      localStorage.setItem("Email", email);
      if (checkIn) {
        localStorage.setItem("Password", password);
      } else {
        localStorage.removeItem("Password");
      }

      navigate("/landing");
    } else {
      setCredentialMessage(false);
    }
  };

  if (restoring) {
    return (
      <main className="p-4 sm:p-5 bg-gray-100 min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </main>
    );
  }

  return (
    <>
      <main className="p-4 sm:p-5 bg-gray-100 min-h-screen">
        <form
          className="w-full max-w-[400px] mx-auto p-4 sm:p-6 my-8 sm:my-16"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            login();
          }}
        >
          <h2 className="text-2xl font-semibold text-center mb-5 ">
            Login to your account
          </h2>

          <div className="mb-4">
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              id="loginEmail"
              type="email"
              name="email"
              placeholder="Your email address"
              className="border-gray-300 border p-3 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full"
            />
          </div>
          <div className="mb-4">
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              id="loginPassword"
              type="password"
              name="password"
              placeholder="Your password"
              className="border-gray-300 border p-3 focus:border-purple-500 focus:outline-none focus:ring-purple-500 rounded-md w-full"
            />
          </div>

          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center">
              <input
                id="loginRememberMe"
                type="checkbox"
                checked={checkIn}
                onChange={(e) => setCheckIn(e.target.checked)}
                className="mr-3 rounded border-gray-300 text-purple-500 focus:ring-purple-500"
              />
              <label htmlFor="loginRememberMe">Remember Me</label>
            </div>
          </div>
          {!credentialmessage && (
            <p className="text-red-500 mb-3">
              Email id & Password do not match !
            </p>
          )}
          <button
            type="submit"
            className="btn-primary bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 w-full p-3"
          >
            Login
          </button>
        </form>
      </main>
    </>
  );
};

export default Login;
