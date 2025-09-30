
import React from "react";
import myImage from "../assets/image.png";
import Laptop from "../assets/laptop.png";
import Dots from "../assets/dots.png";
import { FaGem } from "react-icons/fa";
import { DocumentDuplicateIcon } from "@heroicons/react/24/outline";

const features = [
  {
    icon: <DocumentDuplicateIcon className="w-16 h-16 sm:w-20 sm:h-20 text-white mb-4" />,
    title: "30 New feature pages",
    description:
      "Startup Framework contains components and complex blocks which can be easily customized.",
  },
  {
    icon: <FaGem className="w-16 h-16 sm:w-20 sm:h-20 text-white mb-4" />,
    title: "Useful Symbol Components",
    description:
      "Samples will show you the feeling on how to play around using the components.",
  },
];

function Content1() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image */}
      <img
        src={myImage}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover brightness-50 contrast-100 saturate-150 opacity-90 z-0 bg-violet-800"
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 py-12 gap-8">
        {/* Laptop Image */}
        <div className="flex justify-center lg:justify-start w-full lg:w-1/2">
  <img
    src={Laptop}
    alt="Laptop"
    className="w-full mr-20 max-w-md sm:max-w-lg md:max-w-xl lg:max-w-full h-auto object-cover"
  />
</div>


        {/* Content Text & Features */}
        <div className="flex flex-col w-full lg:w-1/2 gap-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            We Create Something New
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white max-w-full lg:max-w-xl">
            We have created a new product that will help designers, developers
            and companies create websites for their startups quickly and easily.
          </p>

          {/* Features */}
          <div className="flex flex-col md:flex-row gap-8 mt-6">
            {features.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 w-full md:w-1/2"
              >
                <div>{item.icon}</div>
                <p className="text-xl sm:text-2xl font-semibold text-white uppercase">
                  {item.title}
                </p>
                <p className="text-sm sm:text-base md:text-lg text-white">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Dots */}
        <img
          src={Dots}
          alt="Decorative Dots"
          className="hidden lg:block absolute top-1/2 right-16 w-6 h-auto z-10"
        />
      </div>
    </div>
  );
}

export default Content1;
