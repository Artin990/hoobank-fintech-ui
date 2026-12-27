import React from "react";
import card from "../../../assets/card.png";
import Button from "../../../Components/Button";

export default function CardDeal() {
  return (
    <section className="w-full px-6 md:px-16">
      <div className="mx-auto flex w-full max-w-7xl flex-col py-6 md:py-16 lg:flex-row">
        <div className="flex flex-1 flex-col items-start justify-center">
          <h2 className="w-full text-3xl font-semibold leading-relaxed text-white sm:text-4xl lg:text-5xl">
            Find a better card deal <br className="hidden sm:block" /> in few
            easy steps.
          </h2>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-300">
            Arcu tortor, purus in mattis at sed integer faucibus. Aliquet quis
            aliquet eget mauris tortor.ç Aliquet ultrices ac, ametau.
          </p>

          <Button className="mt-10" />
        </div>

        <div className="ml-0 mt-10 flex flex-1 items-center justify-center lg:ml-10 lg:mt-0">
          <img src={card} alt="card" className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
