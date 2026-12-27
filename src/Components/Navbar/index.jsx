import React, { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import logo from "../../assets/logo.svg";

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="w-full px-6 md:px-16">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between py-6">
        <img src={logo} alt="logo" className="h-8 w-32" />

        <ul className="hidden list-none items-center sm:flex">
          <li
            onClick={() => setActive("Home")}
            className={`mr-8 cursor-pointer text-base ${
              active == "Home" ? "text-white" : "text-gray-300"
            }`}
          >
            <a href="#home">Home</a>
          </li>
          <li
            onClick={() => setActive("Features")}
            className={`mr-8 cursor-pointer text-base ${
              active == "Features" ? "text-white" : "text-gray-300"
            }`}
          >
            <a href="#features">Features</a>
          </li>
          <li
            onClick={() => setActive("Product")}
            className={`mr-8 cursor-pointer text-base ${
              active == "Product" ? "text-white" : "text-gray-300"
            }`}
          >
            <a href="#product">Product</a>
          </li>
          <li
            onClick={() => setActive("Clients")}
            className={`cursor-pointer text-base ${
              active == "Clients" ? "text-white" : "text-gray-300"
            }`}
          >
            <a href="#clients">Clients</a>
          </li>
        </ul>

        <div className="relative sm:hidden">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-white"
          >
            {showMenu ? (
              <FaXmark className="text-3xl" />
            ) : (
              <FaBars className="text-3xl" />
            )}
          </button>

          {showMenu && (
            <div className="sidebar absolute right-0 top-12 z-10 flex w-52 flex-col rounded-xl bg-black-gradient p-6">
              <ul className="flex list-none flex-col items-start">
                <li
                  onClick={() => setActive("Home")}
                  className={`mb-4 cursor-pointer text-base ${
                    active == "Home" ? "text-white" : "text-gray-300"
                  }`}
                >
                  <a href="#home">Home</a>
                </li>
                <li
                  onClick={() => setActive("Features")}
                  className={`mb-4 cursor-pointer text-base ${
                    active == "Features" ? "text-white" : "text-gray-300"
                  }`}
                >
                  <a href="#features">Features</a>
                </li>
                <li
                  onClick={() => setActive("Product")}
                  className={`mb-4 cursor-pointer text-base ${
                    active == "Product" ? "text-white" : "text-gray-300"
                  }`}
                >
                  <a href="#product">Product</a>
                </li>
                <li
                  onClick={() => setActive("Clients")}
                  className={`cursor-pointer text-base ${
                    active == "Clients" ? "text-white" : "text-gray-300"
                  }`}
                >
                  <a href="#clients">Clients</a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
