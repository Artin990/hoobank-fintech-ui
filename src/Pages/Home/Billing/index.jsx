import React from "react";
import apple from "../../../assets/apple.svg";
import bill from "../../../assets/bill.png";
import google from "../../../assets/google.svg";

export default function Billing() {
  return (
    <section id="product" className="w-full px-6 md:px-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col-reverse py-6 md:py-16 lg:flex-row">
        <div className="relative mr-0 mt-10 flex flex-1 items-center justify-center lg:mr-10 lg:mt-0">
          <img src={bill} alt="billing" className="relative z-10 h-full w-full" />

          <div className="white__gradient absolute -left-1/2 top-0 z-0 h-1/2 w-1/2 rounded-full" />
          <div className="pink__gradient absolute -left-1/2 bottom-0 z-0 h-1/2 w-1/2 rounded-full" />
        </div>

        <div className="flex flex-1 flex-col items-start justify-center">
          <h2 className="w-full text-3xl font-semibold leading-relaxed text-white sm:text-4xl lg:text-5xl">
            Easily control your <br className="hidden sm:block" /> billing &
            invoicing
          </h2>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-300">
            Elit enim sed massa etiam. Mauris eu adipiscing ultrices ametodio
            aenean neque. Fusce ipsum orci rhoncus aliporttitor integer platea
            placerat.
          </p>

          <div className="mt-6 flex flex-row flex-wrap lg:mt-10">
            <img
              src={apple}
              alt="apple"
              className="mr-5 h-11 w-32 cursor-pointer object-contain"
            />
            <img
              src={google}
              alt="google"
              className="h-11 w-36 cursor-pointer object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
