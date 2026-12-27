import React from "react";
import quotes from "../../../../assets/quotes.svg";

export default function FeedbackCard({ content, name, title, img }) {
  return (
    <div className="feedback-card my-5 mr-0 flex max-w-sm flex-col justify-between rounded-2xl px-10 py-12 md:mr-10">
      <img src={quotes} alt="quotes" className="h-7 w-11 object-contain" />

      <p className="my-10 text-lg leading-relaxed text-white">{content}</p>

      <div className="flex flex-row">
        <img src={img} alt={name} className="h-12 w-12 rounded-full" />

        <div className="ml-4 flex flex-col">
          <h4 className="text-xl font-semibold text-white">{name}</h4>
          <p className="text-base text-gray-300">{title}</p>
        </div>
      </div>
    </div>
  );
}
