import React from 'react'
import Userimg1 from "../assets/user1.jpg";
import Userimg2 from "../assets/user2.jpg";
import Userimg3 from "../assets/user3.jpg";
import Userimg4 from "../assets/user4.jpg";

function Testimonial() {
  return (
    <>
      <div className="w-full min-h-screen bg-purple-950 flex flex-col justify-center ">
        <div className="w-full max-w-[1000px] mx-auto px-4">
          <div>
            <p className="font-dmSans font-bold text-3xl sm:text-4xl md:text-5xl leading-snug text-white mt-20 text-center md:text-left">
              Our Happy Clients
            </p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-between gap-8 mt-10">
            {/* Card 1 */}
            <div className="flex flex-col md:flex-row items-start bg-purple-950 border-2 border-gray-700 rounded-xl p-6 md:p-10 max-w-md w-full">
              <img src={Userimg1} alt="" className="w-full md:w-20 rounded-2xl object-cover" />
              <div className="mt-4 md:mt-0 md:ml-6 text-white font-dmSans font-medium text-lg flex flex-col justify-between">
                <p>
                  Get a fully retina ready site when you build with Startup Framework. Websites look sharper and more gorgeous on devices with retina display support
                </p>
                <p className="mt-4 text-sm uppercase text-gray-500 font-medium">Rayhan Curran</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col md:flex-row items-start bg-purple-950 border-2 border-gray-700 rounded-xl p-6 md:p-10 max-w-md w-full">
              <img src={Userimg2} alt="" className="w-full md:w-20 rounded-2xl object-cover" />
              <div className="mt-4 md:mt-0 md:ml-6 text-white font-dmSans font-medium text-lg flex flex-col justify-between">
                <p>
                  GAs a business targeting high net worth individuals, we were looking for a slick, cool and minimalistic design for our website
                </p>
                <p className="mt-4 text-sm uppercase text-gray-500 font-medium">Kayley Frame</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col md:flex-row items-start bg-purple-950 border-2 border-gray-700 rounded-xl p-6 md:p-10 max-w-md w-full">
              <img src={Userimg3} alt="" className="w-full md:w-20 rounded-2xl object-cover" />
              <div className="mt-4 md:mt-0 md:ml-6 text-white font-dmSans font-medium text-lg flex flex-col justify-between">
                <p>
                  The most important part of the Startup Framework is the samples.
                </p>
                <p className="mt-4 text-sm uppercase text-gray-500 font-medium">Gene Whitfield</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col md:flex-row items-start bg-purple-950 border-2 border-gray-700 rounded-xl p-6 md:p-10 max-w-md w-full">
              <img src={Userimg4} alt="" className="w-full md:w-20 rounded-2xl object-cover" />
              <div className="mt-4 md:mt-0 md:ml-6 text-white font-dmSans font-medium text-lg flex flex-col justify-between">
                <p>
                  I’ve built my website with Startup just in one day, and it was ready-to-go.
                </p>
                <p className="mt-4 text-sm uppercase text-gray-500 font-medium">Allan Kim</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Testimonial;
