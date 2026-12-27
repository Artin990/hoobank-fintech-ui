import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-7xl flex-col items-center justify-center px-6 text-center">
      <h2 className="text-4xl font-semibold text-white">404</h2>
      <p className="mt-3 text-lg text-gray-300">This page does not exist.</p>

      <Link
        to="/"
        className="mt-8 rounded-lg bg-blue-gradient px-6 py-4 text-lg font-medium text-black"
      >
        Back to home
      </Link>
    </section>
  );
}
