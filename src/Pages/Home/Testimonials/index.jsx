import React from "react";
import FeedbackCard from "./FeedbackCard";
import people01 from "../../../assets/people01.png";
import people02 from "../../../assets/people02.png";
import people03 from "../../../assets/people03.png";

export default function Testimonials() {
  return (
    <section id="clients" className="w-full px-6 md:px-16">
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-center py-6 md:py-16">
        <div className="blue__gradient absolute -right-1/2 bottom-40 z-0 h-3/5 w-3/5 rounded-full" />

        <div className="relative z-10 mb-6 flex w-full flex-col items-center justify-between lg:mb-16 lg:flex-row">
          <h2 className="w-full text-3xl font-semibold leading-relaxed text-white sm:text-4xl lg:text-5xl">
            What People are <br className="hidden sm:block" /> saying about us
          </h2>

          <div className="mt-6 w-full lg:mt-0">
            <p className="max-w-md text-left text-lg leading-relaxed text-gray-300">
              Everything you need to accept card payments and grow your business
              anywhere on the planet.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex w-full flex-wrap justify-center sm:justify-start">
          <FeedbackCard
            img={people01}
            name="Herman Jensen"
            title="Founder & Leader"
            content="Money is only a tool. It will take you wherever you wish, but it will not replace you as the driver."
          />

          <FeedbackCard
            img={people02}
            name="Steve Mark"
            title="Founder & Leader"
            content="Money makes your life easier. If you're lucky to have it, you're lucky."
          />

          <FeedbackCard
            img={people03}
            name="Kenn Gallagher"
            title="Founder & Leader"
            content="It is usually people in the money business, finance, and international trade that are really rich."
          />
        </div>
      </div>
    </section>
  );
}
