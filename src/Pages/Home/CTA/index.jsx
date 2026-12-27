import React from "react";
import Button from "../../../Components/Button";

export default function CTA() {
  return (
    <section className="w-full px-6 md:px-16">
      <div className="box-shadow mx-auto my-6 flex w-full max-w-7xl flex-col items-center justify-center rounded-2xl bg-black-gradient-2 px-6 py-4 md:my-16 lg:flex-row lg:px-16 lg:py-12">
        <div className="flex flex-1 flex-col">
          <h2 className="w-full text-3xl font-semibold leading-relaxed text-white sm:text-4xl lg:text-5xl">
            Let’s try our service now!
          </h2>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-300">
            Everything you need to accept card payments and grow your business
            anywhere on the planet.
          </p>
        </div>

        <div className="ml-0 mt-10 flex items-center justify-center lg:ml-10 lg:mt-0">
          <Button />
        </div>
      </div>
    </section>
  );
}
