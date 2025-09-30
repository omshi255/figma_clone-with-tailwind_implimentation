import React from 'react'
import Showcase1 from "../assets/showcase1.png"
import Showcase2 from "../assets/showcase2.png"
import Showcase3 from "../assets/showcase3.png"
import Showcase4 from "../assets/showcase4.png"

function ShowCase() {
  return (
    <>
      <div className="relative w-full min-h-screen bg-violet-950 px-4 py-6">
        <div className="absolute inset-0 flex items-center justify-center flex-wrap overflow-y-auto">
          <div className="w-full sm:w-4/5 lg:w-3/5 xl:w-2/5 min-h-[80%] backdrop-blur-md flex items-center justify-center flex-wrap gap-20 p-4">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between w-full px-4 sm:px-10 py-4">
              <h1 className="text-white font-bold text-2xl sm:text-3xl mb-4 sm:mb-0">
                Last Works
              </h1>
              <button className="text-white border px-4 sm:px-6 py-2 rounded-full hover:bg-white/10 text-sm sm:text-base">
                View All
              </button>
            </div>

            {/* Card 1 */}
            <div className="w-full sm:w-72 md:w-80 flex flex-col items-center justify-between text-center">
              <img src={Showcase1} alt="" className="w-full rounded-lg object-cover" />
              <p className="text-white pt-3 uppercase text-sm">UI KIT</p>
              <p className="text-white pb-2 font-bold text-lg sm:text-xl">Mozart Project</p>
            </div>

            {/* Card 2 */}
            <div className="w-full sm:w-72 md:w-80 flex flex-col items-center justify-between text-center">
              <img src={Showcase2} alt="" className="w-full rounded-lg object-cover" />
              <p className="text-white pt-3 uppercase text-sm">Framework</p>
              <p className="text-white pb-2 font-bold text-lg sm:text-xl">Startup Framework 2.0</p>
            </div>

            {/* Card 3 */}
            <div className="w-full sm:w-72 md:w-80 flex flex-col items-center justify-between text-center">
              <img src={Showcase3} alt="" className="w-full rounded-lg object-cover" />
              <p className="text-white pt-3 uppercase text-sm">UI KIT</p>
              <p className="text-white pb-2 font-bold text-lg sm:text-xl">From the sky</p>
            </div>

            {/* Card 4 */}
            <div className="w-full sm:w-72 md:w-80 flex flex-col items-center justify-between text-center">
              <img src={Showcase4} alt="" className="w-full rounded-lg object-cover" />
              <p className="text-white pt-3 uppercase text-sm">UI KIT</p>
              <p className="text-white pb-2 font-bold text-lg sm:text-xl">Air Forces</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ShowCase
