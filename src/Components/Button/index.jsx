import React from "react";

export default function Button({ className = "" }) {
  return (
    <button
      className={`cursor-pointer rounded-lg bg-blue-gradient px-6 py-4 text-lg font-medium text-black ${className}`}
    >
      Get Started
    </button>
  );
}
