import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./../image/logo.png";
import useEcomStore from "../../store/useEcomStore";

const Header = () => {
  const navigate = useNavigate();
  const logoutStore = useEcomStore((state) => state.logout);

  const [myAccount, setMyAccount] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dropdownMyaccount = (e) => {
    e.preventDefault();
    setMyAccount((open) => !open);
  };

  const goTo = (path) => {
    setMobileOpen(false);
    setMyAccount(false);
    navigate(path);
  };

  const logout = () => {
    logoutStore();
    setMobileOpen(false);
    setMyAccount(false);
    navigate("/");
  };

  // Lock page scroll while mobile menu is open (stops pull-to-refresh / page jump)
  useEffect(() => {
    if (!mobileOpen) return;

    const scrollY = window.scrollY;
    const { style } = document.body;

    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.left = "0";
    style.right = "0";
    style.width = "100%";
    style.overflow = "hidden";

    return () => {
      style.position = "";
      style.top = "";
      style.left = "";
      style.right = "";
      style.width = "";
      style.overflow = "";
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const mobileLinks = [
    { label: "Home", path: "/landing" },
    { label: "Categories", path: "/category" },
    { label: "Cart", path: "/cart" },
    { label: "My Profile", path: "/profile" },
    { label: "Watchlist", path: "/watchlist" },
    { label: "My Orders", path: "/orders" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-800 shadow-md text-white">
        <div className="flex items-center justify-between min-h-14 px-3 sm:px-4">
          <button
            type="button"
            className="flex items-center py-2 shrink-0"
            onClick={() => goTo("/landing")}
            aria-label="Go home"
          >
            <img
              src={logo}
              alt="Logo"
              className="h-9 w-auto sm:h-10 object-contain"
            />
          </button>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-2 lg:gap-5">
              <li>
                <button
                  type="button"
                  className="block py-3 px-3 hover:bg-slate-900 rounded"
                  onClick={() => navigate("/landing")}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="block py-3 px-3 hover:bg-slate-900 rounded"
                  onClick={() => navigate("/category")}
                >
                  Categories
                </button>
              </li>
            </ul>
          </nav>

          <nav className="hidden md:block">
            <ul className="flex items-center gap-2 lg:gap-4">
              <li>
                <button
                  type="button"
                  onClick={() => navigate("/cart")}
                  className="inline-flex items-center py-3 px-3 hover:bg-slate-900 rounded"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Cart
                </button>
              </li>
              <li className="relative">
                <button
                  type="button"
                  onClick={dropdownMyaccount}
                  className="flex items-center py-3 px-3 hover:bg-slate-900 rounded"
                >
                  <span className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    My Account
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 ml-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {myAccount && (
                  <ul className="absolute z-50 right-0 mt-1 bg-slate-800 py-2 w-48 shadow-lg rounded-b">
                    <li>
                      <button
                        type="button"
                        className="flex w-full px-3 py-2 hover:bg-slate-900 text-left"
                        onClick={() => goTo("/profile")}
                      >
                        My Profile
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="flex w-full px-3 py-2 hover:bg-slate-900 text-left"
                        onClick={() => goTo("/watchlist")}
                      >
                        Watchlist
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="flex w-full px-3 py-2 hover:bg-slate-900 text-left"
                        onClick={() => goTo("/orders")}
                      >
                        My Orders
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="flex w-full px-3 py-2 hover:bg-slate-900 text-left"
                        onClick={logout}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="p-2.5 -mr-1 block md:hidden rounded hover:bg-slate-700"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />

          <nav
            className="absolute top-0 right-0 h-full w-[min(100%,20rem)] max-w-full bg-slate-800 text-white shadow-xl flex flex-col overscroll-contain"
            onTouchMove={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between min-h-14 px-4 border-b border-slate-700 shrink-0">
              <span className="font-semibold text-lg">Menu</span>
              <button
                type="button"
                className="p-2 rounded hover:bg-slate-700"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <ul className="flex-1 overflow-y-auto overscroll-contain py-2">
              {mobileLinks.map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3.5 hover:bg-slate-900 active:bg-slate-900 text-base"
                    onClick={() => goTo(link.path)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="border-t border-slate-700 mt-2 pt-2">
                <button
                  type="button"
                  className="w-full text-left px-5 py-3.5 hover:bg-slate-900 active:bg-slate-900 text-base text-red-300"
                  onClick={logout}
                >
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
