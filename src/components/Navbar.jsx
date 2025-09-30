import React from "react";
import { Globe } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-20 flex justify-center py-6">
      <ul className="flex space-x-8 text-sm font-medium">
        <li className="text-gray-400 cursor-pointer">Home</li>
        <li className="text-white hover:text-indigo-400 cursor-pointer font-semibold">
          Features
        </li>
        <li className="text-white hover:text-indigo-400 cursor-pointer font-semibold">
          Pricing
        </li>
        <li className="text-white hover:text-indigo-400 cursor-pointer font-semibold">
          Blog
        </li>
        <li className="text-white hover:text-indigo-400 cursor-pointer">
                <Globe size={18} />
        </li>
        <li className="text-white hover:text-indigo-400 cursor-pointer font-semibold">
          Bē
        </li>
      </ul>
    </nav>
  );
}