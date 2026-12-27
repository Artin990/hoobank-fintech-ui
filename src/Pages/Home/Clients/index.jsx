import React from "react";
import airbnb from "../../../assets/airbnb.png";
import binance from "../../../assets/binance.png";
import coinbase from "../../../assets/coinbase.png";
import dropbox from "../../../assets/dropbox.png";

export default function Clients() {
  return (
    <section className="w-full px-6 md:px-16">
      <div className="mx-auto my-4 flex w-full max-w-7xl flex-wrap items-center justify-center">
        <div className="m-5 flex min-w-32 flex-1 items-center justify-center sm:min-w-48">
          <img
            src={airbnb}
            alt="airbnb"
            className="w-24 object-contain sm:w-48"
          />
        </div>

        <div className="m-5 flex min-w-32 flex-1 items-center justify-center sm:min-w-48">
          <img
            src={binance}
            alt="binance"
            className="w-24 object-contain sm:w-48"
          />
        </div>

        <div className="m-5 flex min-w-32 flex-1 items-center justify-center sm:min-w-48">
          <img
            src={coinbase}
            alt="coinbase"
            className="w-24 object-contain sm:w-48"
          />
        </div>

        <div className="m-5 flex min-w-32 flex-1 items-center justify-center sm:min-w-48">
          <img
            src={dropbox}
            alt="dropbox"
            className="w-24 object-contain sm:w-48"
          />
        </div>
      </div>
    </section>
  );
}
