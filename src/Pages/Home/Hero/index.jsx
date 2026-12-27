import React from "react";
import discount from "../../../assets/discount.svg";
import robot from "../../../assets/robot.png";
import GetStarted from "../../../Components/GetStarted";

export default function Hero() {
  return (
    <section id="home" className="w-full px-6 md:px-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col py-6 md:py-16 lg:flex-row">
        <div className="flex flex-1 flex-col items-start justify-center">
          <div className="mb-4 flex flex-row items-center rounded-lg bg-discount-gradient px-4 py-1.5">
            <img src={discount} alt="discount" className="h-8 w-8" />
            <p className="ml-2 text-base leading-relaxed text-gray-300">
              <span className="text-white">20%</span> Discount For{" "}
              <span className="text-white">1 Month</span> Account
            </p>
          </div>

          <div className="flex w-full flex-row items-center justify-between">
            <h1 className="flex-1 text-4xl font-semibold leading-snug text-white sm:text-5xl lg:text-7xl">
              The Next <br className="hidden sm:block" />{" "}
              <span className="text-gradient">Generation</span>{" "}
            </h1>

            <div className="mr-4 hidden lg:block">
              <GetStarted />
            </div>
          </div>

          <h1 className="w-full text-4xl font-semibold leading-snug text-white sm:text-5xl lg:text-6xl">
            Payment Method.
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-300">
            Our team of experts uses a methodology to identify the credit cards
            most likely to fit your needs. We examine annual percentage rates,
            annual fees.
          </p>
        </div>

        <div className="relative my-10 flex flex-1 items-center justify-center lg:my-0">
          <img src={robot} alt="robot" className="relative z-10 h-full w-full" />

          <div className="pink__gradient absolute top-0 z-0 h-1/3 w-2/5" />
          <div className="white__gradient absolute bottom-40 z-0 h-4/5 w-4/5 rounded-full" />
          <div className="blue__gradient absolute bottom-20 right-20 z-0 h-1/2 w-1/2" />
        </div>

        <div className="mt-8 flex items-center justify-center lg:hidden">
          <GetStarted />
        </div>
      </div>
    </section>
  );
}
