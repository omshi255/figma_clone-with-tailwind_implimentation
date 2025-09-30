// import React from 'react'
// import Userimg1 from '../assets/user1.jpg'
// import Teamimg2 from '../assets/team2.png'
// import Teamimg3 from '../assets/team3.png'
// import Teamimg4 from '../assets/team4.png'
// import Teamimg5 from '../assets/team5.png'
// import { FaTwitter, FaInstagram, FaFacebook, FaGlobe } from 'react-icons/fa';
// function Team() {
//   return (
//    <>
//     <div className='w-full h-screen bg-purple-950 p-20 flex flex-col items-start justify-evenly '>
//       <div>
//         <p className='w-64 text-4xl text-white font-bold'>Startup Crew</p>
//       <p className='w-3/6 text-xl text-white mt-10'>The most important part of the Startup Framework is the samples. The samples form a set of 25 usable pages you can use as is or you can add new blocks from UI Kit.</p>
//       </div>
//       <div className='w-3/6 h-643 flex flex-wrap justify-start p-10'>
//        <div className='flex flex-col items-center justify-evenly w-56 h-48 gap-4 '> 
//         <img src={Userimg1} alt="" className='w-28 h-28 rounded-full'/>
//         <p className='text-white font-bold text-xl'>Leah Salomon</p>
//         <p className='text-gray-300'>UI Designer</p>
//         <div className="flex space-x-4 text-2xl text-white">
//       <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
//         <FaTwitter />
//       </a>
//       <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
//         <FaInstagram />
//       </a>
//       <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
//         <FaFacebook />
//       </a>
//       <a href="https://yourportfolio.com" target="_blank" rel="noopener noreferrer">
//         <FaGlobe />
//       </a>
//     </div>
//        </div>
//        <div className='flex flex-col items-center justify-evenly w-56 h-48 gap-4'> 
//         <img src={Teamimg2} alt="" className='w-28 h-28 rounded-full'/>
//         <p className='text-white font-bold text-xl'>Colin Timmons</p>
//         <p className='text-gray-300'>UX Designer</p>
//         <div className="flex space-x-4 text-2xl text-white">
//       <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
//         <FaTwitter />
//       </a>
//       <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
//         <FaInstagram />
//       </a>
      
//     </div>
//        </div>
//        <div className='flex flex-col items-center justify-evenly w-56 h-48 gap-4'> 
//         <img src={Teamimg3} alt="" className='w-28 h-28 rounded-full'/>
//         <p className='text-white font-bold text-xl'>Miguel Osborne</p>
//         <p className='text-gray-300'>Front-end Developer</p>
//         <div className="flex space-x-4 text-2xl text-white">
//       <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
//         <FaTwitter />
//       </a>
//       <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
//         <FaInstagram />
//       </a>
//       <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
//         <FaFacebook />
//       </a>
     
//     </div>
//        </div>
//       <div className='flex flex-col items-center justify-evenly w-56 h-48 gap-4'> 
//         <img src={Teamimg4} alt="" className='w-28 h-28 rounded-full'/>
//         <p className='text-white font-bold text-xl'>Taylor Simon</p>
//         <p className='text-gray-300'>Product Manager</p>
//         <div className="flex space-x-4 text-2xl text-white">
//       <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
//         <FaTwitter />
//       </a>
//       <a href="https://yourportfolio.com" target="_blank" rel="noopener noreferrer">
//         <FaGlobe />
//       </a>
//     </div>
//        </div>
//       <div className='flex flex-col items-center justify-evenly w-56 h-48 gap-4'> 
//         <img src={Teamimg5} alt="" className='w-28 h-28 rounded-full'/>
//         <p className='text-white font-bold text-xl'>Steven MacAlister</p>
//         <p className='text-gray-300'>Copyrighter</p>
//         <div className="flex space-x-4 text-2xl text-white">
     
//       <a href="https://yourportfolio.com" target="_blank" rel="noopener noreferrer">
//         <FaGlobe />
//       </a>
//     </div>
//        </div>
//       </div>
//     </div>
//    </>
//   )
// }

// export default Team
import React from "react";
import Userimg1 from "../assets/user1.jpg";
import Teamimg2 from "../assets/team2.png";
import Teamimg3 from "../assets/team3.png";
import Teamimg4 from "../assets/team4.png";
import Teamimg5 from "../assets/team5.png";
import { FaTwitter, FaInstagram, FaFacebook, FaGlobe } from "react-icons/fa";

const teamData = [
  {
    img: Userimg1,
    name: "Leah Salomon",
    role: "UI Designer",
    socials: [
      { icon: <FaTwitter />, link: "https://twitter.com" },
      { icon: <FaInstagram />, link: "https://instagram.com" },
      { icon: <FaFacebook />, link: "https://facebook.com" },
      { icon: <FaGlobe />, link: "https://yourportfolio.com" },
    ],
  },
  {
    img: Teamimg2,
    name: "Colin Timmons",
    role: "UX Designer",
    socials: [
      { icon: <FaTwitter />, link: "https://twitter.com" },
      { icon: <FaInstagram />, link: "https://instagram.com" },
    ],
  },
  {
    img: Teamimg3,
    name: "Miguel Osborne",
    role: "Front-end Developer",
    socials: [
      { icon: <FaTwitter />, link: "https://twitter.com" },
      { icon: <FaInstagram />, link: "https://instagram.com" },
      { icon: <FaFacebook />, link: "https://facebook.com" },
    ],
  },
  {
    img: Teamimg4,
    name: "Taylor Simon",
    role: "Product Manager",
    socials: [
      { icon: <FaTwitter />, link: "https://twitter.com" },
      { icon: <FaGlobe />, link: "https://yourportfolio.com" },
    ],
  },
  {
    img: Teamimg5,
    name: "Steven MacAlister",
    role: "Copyrighter",
    socials: [{ icon: <FaGlobe />, link: "https://yourportfolio.com" }],
  },
];

function Team() {
  return (
    <section className="w-full bg-purple-950 px-6 py-16 md:px-20 flex flex-col gap-12">
      <div>
        <p className="max-w-xs text-3xl sm:text-4xl text-white font-bold">
          Startup Crew
        </p>
        <p className="max-w-3xl text-base sm:text-lg md:text-xl text-white mt-6">
          The most important part of the Startup Framework is the samples. The
          samples form a set of 25 usable pages you can use as is or you can add
          new blocks from UI Kit.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
        {teamData.map((member, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-3 text-center"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover"
            />
            <p className="text-white font-bold text-lg sm:text-xl">
              {member.name}
            </p>
            <p className="text-gray-300 text-sm sm:text-base">{member.role}</p>
            <div className="flex space-x-4 text-xl sm:text-2xl text-white">
              {member.socials.map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 transition"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Team;
