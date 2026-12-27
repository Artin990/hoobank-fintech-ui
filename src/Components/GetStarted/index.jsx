import React from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function GetStarted() {
  return (
    <div className="flex h-36 w-36 cursor-pointer items-center justify-center rounded-full bg-blue-gradient p-0.5">
      <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-black">
        <div className="flex flex-row items-start justify-center">
          <p className="text-lg font-medium leading-tight">
            <span className="text-gradient">Get</span>
          </p>
          <FaArrowUp className="ml-1 text-2xl text-white" />
        </div>

        <p className="text-lg font-medium leading-tight">
          <span className="text-gradient">Started</span>
        </p>
      </div>
    </div>
  );
}
