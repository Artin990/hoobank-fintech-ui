import React from "react";
import Button from "../../../Components/Button";
import star from "../../../assets/Star.svg";
import shield from "../../../assets/Shield.svg";
import send from "../../../assets/Send.svg";

export default function Business() {
  return (
    <section id="features" className="w-full px-6 md:px-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col py-6 md:py-16 lg:flex-row">
        <div className="flex flex-1 flex-col items-start justify-center">
          <h2 className="w-full text-3xl font-semibold leading-relaxed text-white sm:text-4xl lg:text-5xl">
            You do the business, <br className="hidden sm:block" /> we’ll handle
            the money.
          </h2>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-300">
            With the right credit card, you can improve your financial life by
            building credit, earning rewards and saving money. But with hundreds
            of credit cards on the market.
          </p>

          <Button className="mt-10" />
        </div>

        <div className="relative ml-0 mt-10 flex flex-1 flex-col items-center justify-center lg:ml-10 lg:mt-0">
          <div className="feature-card mb-6 flex w-full flex-row rounded-2xl p-6">
            <div className="feature-icon flex h-16 w-16 items-center justify-center rounded-full">
              <img
                src={star}
                alt="star"
                className="h-1/2 w-1/2 object-contain"
              />
            </div>

            <div className="ml-3 flex flex-1 flex-col">
              <h4 className="mb-1 text-lg font-semibold text-white">Rewards</h4>
              <p className="text-base leading-normal text-gray-300">
                The best credit cards offer some tantalizing combinations of
                promotions and prizes
              </p>
            </div>
          </div>

          <div className="feature-card mb-6 flex w-full flex-row rounded-2xl p-6">
            <div className="feature-icon flex h-16 w-16 items-center justify-center rounded-full">
              <img
                src={shield}
                alt="shield"
                className="h-1/2 w-1/2 object-contain"
              />
            </div>

            <div className="ml-3 flex flex-1 flex-col">
              <h4 className="mb-1 text-lg font-semibold text-white">
                100% Secured
              </h4>
              <p className="text-base leading-normal text-gray-300">
                We take proactive steps make sure your information and
                transactions are secure.
              </p>
            </div>
          </div>

          <div className="feature-card flex w-full flex-row rounded-2xl p-6">
            <div className="feature-icon flex h-16 w-16 items-center justify-center rounded-full">
              <img
                src={send}
                alt="send"
                className="h-1/2 w-1/2 object-contain"
              />
            </div>

            <div className="ml-3 flex flex-1 flex-col">
              <h4 className="mb-1 text-lg font-semibold text-white">
                Balance Transfer
              </h4>
              <p className="text-base leading-normal text-gray-300">
                A balance transfer credit card can save you a lot of money in
                interest charges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
