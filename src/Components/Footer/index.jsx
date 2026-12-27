import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa6";
import logo from "../../assets/logo.svg";

export default function Footer() {
  return (
    <section className="w-full px-6 md:px-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col py-8 md:py-16">
        <div className="mb-8 flex w-full flex-col items-start justify-center lg:flex-row">
          <div className="flex w-full flex-col justify-start lg:w-2/5 lg:pr-10">
            <img
              src={logo}
              alt="logo"
              className="h-16 w-64 object-contain object-left"
            />
            <p className="mt-4 max-w-xs text-lg leading-relaxed text-gray-300">
              A new way to make the payments easy, reliable and secure.
            </p>
          </div>

          <div className="mt-10 flex w-full flex-row flex-wrap justify-between lg:mt-0 lg:w-3/5">
            <div className="my-4 flex min-w-40 flex-col lg:my-0">
              <h4 className="text-lg font-medium text-white">Useful Links</h4>

              <ul className="mt-4 list-none">
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Content</a>
                </li>
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">How it Works</a>
                </li>
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Create</a>
                </li>
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Explore</a>
                </li>
                <li className="cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Terms & Services</a>
                </li>
              </ul>
            </div>

            <div className="my-4 flex min-w-40 flex-col lg:my-0">
              <h4 className="text-lg font-medium text-white">Community</h4>

              <ul className="mt-4 list-none">
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Help Center</a>
                </li>
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Partners</a>
                </li>
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Suggestions</a>
                </li>
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Blog</a>
                </li>
                <li className="cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Newsletters</a>
                </li>
              </ul>
            </div>

            <div className="my-4 flex min-w-40 flex-col lg:my-0">
              <h4 className="text-lg font-medium text-white">Partner</h4>

              <ul className="mt-4 list-none">
                <li className="mb-4 cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Our Partner</a>
                </li>
                <li className="cursor-pointer text-base text-gray-300 hover:text-cyan-400">
                  <a href="#">Become a Partner</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-center justify-between border-t border-gray-700 pt-6 lg:flex-row">
          <p className="text-center text-lg text-white">
            Copyright Ⓒ 2022 HooBank. All Rights Reserved.
          </p>

          <div className="mt-6 flex flex-row lg:mt-0">
            <a href="#" className="mr-6 text-white hover:text-cyan-400">
              <FaInstagram className="text-xl" />
            </a>
            <a href="#" className="mr-6 text-white hover:text-cyan-400">
              <FaFacebook className="text-xl" />
            </a>
            <a href="#" className="mr-6 text-white hover:text-cyan-400">
              <FaTwitter className="text-xl" />
            </a>
            <a href="#" className="text-white hover:text-cyan-400">
              <FaLinkedin className="text-xl" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
