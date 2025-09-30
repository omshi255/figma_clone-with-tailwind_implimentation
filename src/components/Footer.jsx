// import React from 'react'
// import { FaTwitter,  FaFacebook, FaGoogle } from 'react-icons/fa';
// function Footer() {
//   return (
//   <>
//   <div className='h-56 w-full bg-violet-950'>
//     <div className="flex items-start justify-between w-4/6 mx-auto p-10">
//         <div><p className='text-white  text-4xl font-bold'>startup3</p></div>
//         <div className='flex gap-10'><p className='text-white text-xl'>Privacy Policy</p>
//         <p className='text-white text-xl'>Terms</p>
//         <p><FaTwitter className='text-white text-xl'/></p>
//         <p><FaFacebook className='text-white text-xl'/></p>
//         <p><FaGoogle className='text-white text-xl'/></p>
//         </div>
      
//     </div>
//     <hr className="border-t-4 border-gray-600 w-4/6 mx-auto my-4"/>
    
//   <div className='w-4/6 mx-auto flex items-center justify-between'>
//      <div className='flex gap-10  text-lg text-white mt-4'>
//         <p>Tour</p>
//         <p>Features</p>
//         <p>Pricing Plans</p>
//         <p>Our Words</p>
//         <p>Brands</p>
//         <p>Contacts</p>
//      </div>
//      <div className='text-white text-lg'> 
//        <p>© 2017 Designmodo. All rights reserved.</p>
//      </div>
//   </div>
//   </div>
//   </>
//   )
// }

// export default Footer
import React from "react";
import { FaTwitter, FaFacebook, FaGoogle } from "react-icons/fa";

// Footer data
const footerData = {
  brand: "startup3",
  policies: ["Privacy Policy", "Terms"],
  social: [
    { icon: <FaTwitter />, link: "#" },
    { icon: <FaFacebook />, link: "#" },
    { icon: <FaGoogle />, link: "#" },
  ],
  links: ["Tour", "Features", "Pricing Plans", "Our Words", "Brands", "Contacts"],
  copyright: "© 2017 Designmodo. All rights reserved.",
};

function Footer() {
  return (
    <footer className="w-full bg-violet-950 text-white px-6 py-10">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between max-w-6xl mx-auto gap-6">
        {/* Brand */}
        <div>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold">{footerData.brand}</p>
        </div>

        {/* Policies & Socials */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          {/* Policies */}
          <div className="flex gap-6">
            {footerData.policies.map((policy, i) => (
              <p key={i} className="text-sm sm:text-lg hover:underline cursor-pointer">
                {policy}
              </p>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {footerData.social.map((s, i) => (
              <a
                key={i}
                href={s.link}
                className="text-lg sm:text-xl hover:text-gray-300 transition"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-t border-gray-600 max-w-6xl mx-auto my-6" />

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto gap-4">
        {/* Links */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm sm:text-base lg:text-lg">
          {footerData.links.map((link, i) => (
            <p key={i} className="hover:underline cursor-pointer">
              {link}
            </p>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-xs sm:text-sm lg:text-lg text-center md:text-right">
          {footerData.copyright}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
