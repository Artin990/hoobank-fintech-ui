import React from "react";

export default function Stats() {
  return (
    <section className="w-full px-6 md:px-16">
      <div className="mx-auto mb-8 flex w-full max-w-7xl flex-row flex-wrap items-center justify-center md:mb-20">
        <div className="m-3 flex min-w-40 flex-1 flex-row items-center justify-start">
          <h4 className="text-2xl font-semibold leading-tight text-white md:text-3xl lg:text-4xl">
            3800+
          </h4>
          <p className="ml-3 text-sm uppercase text-gradient md:text-base lg:text-xl">
            User Active
          </p>
        </div>

        <div className="m-3 flex min-w-40 flex-1 flex-row items-center justify-start">
          <h4 className="text-2xl font-semibold leading-tight text-white md:text-3xl lg:text-4xl">
            230+
          </h4>
          <p className="ml-3 text-sm uppercase text-gradient md:text-base lg:text-xl">
            Trusted by Company
          </p>
        </div>

        <div className="m-3 flex min-w-40 flex-1 flex-row items-center justify-start">
          <h4 className="text-2xl font-semibold leading-tight text-white md:text-3xl lg:text-4xl">
            $230M+
          </h4>
          <p className="ml-3 text-sm uppercase text-gradient md:text-base lg:text-xl">
            Transaction
          </p>
        </div>
      </div>
    </section>
  );
}
