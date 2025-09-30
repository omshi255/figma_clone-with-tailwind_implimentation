import React from "react";
import calltoActionbg from "../assets/calltoactionbg.png";

export default function CalltoAction() {
  return (
    <div className="relative w-full h-screen">
      <img
        src={calltoActionbg}
        alt=""
        className="w-full h-full object-cover filter brightness-75 contrast-200 bg-purple-950/40"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-dmSans font-bold text-[58px] leading-[70px] tracking-[-1px] text-white mb-6">
          Easy to setup.
          <br />
          Easy to maintain
        </h1>
        <p className="text-white text-xl max-w-sm">
          Bootstrap is a widely-used, sleek, intuitive and powerful 
          front-end
          framework for faster and easier web development.
        </p>
        <div className="flex items-center justify-center ">
          <div className="flex items-center justify-center gap-7 mt-6">
            <button className="bg-red-600 w-12 h-12 flex items-center justify-center text-white rounded-full text-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M5 4l10 6-10 6V4z" />
              </svg>
            </button>

            <button className="bg-teal-400 hover:bg-teal-500 w-40 h-12 rounded-full  text-white text-lg font-semibold">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
