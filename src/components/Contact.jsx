// // import React from 'react'
// // import Contactimg  from '../assets/contact.png'
// // import { Phone, Building2, MessageSquare } from "lucide-react";
// // export default function Contact() {
// //   return (
// //     <>
    
// //     <div className="relative w-full h-screen">

// //   <img
// //     src={Contactimg}
// //     alt=""
// //     className="w-full h-full object-cover contrast-125 brightness-100 bg-violet-900"
// //   />

 
// //   <div className="absolute inset-0 flex items-center justify-center">
// //     <div className="w-3/5 h-3/5 rounded-xl">
// //       <div className='flex items-center justify-evenly p-20'> 
  
     
// //       <div className='text-white'> <p className='text-6xl p-4 font-bold'>Let’s Keep in Touch</p>
// //       <p className='text-2xl p-5'>We have created a new product that will help designers, developers and companies create websites for their startups quickly and easily.</p>
// //       <p className="flex items-center gap-3 text-2xl p-5">
// //       <Phone className="cursor-pointer" /> +1 555 505 5050
// //     </p>

// //       <p className='flex items-center gap-3 text-2xl p-5'>  <MessageSquare className=" cursor-pointer" /> info@designmodo.com</p>
// //       <p className='flex items-center gap-3 text-2xl p-5'>  <Building2 className="cursor-pointer" /> San Francisco, CA560 Bush St & 20th Ave, Apt5 San Francisco, 230909</p></div>
// //       <div className='w-[470px] h-[600px] bg-white rounded-xl p-5'>
     
// //       <div className='flex items-start justify-evenly mt-10'>
// //         <div className='flex flex-col justify-center items-start gap-5 uppercase'>
// //             <p>Your name</p> 
// //         <input type="text" placeholder='First name' className='border w-52 h-12 rounded-full mr-5 placeholder:pl-5 ' />
// //         </div>
// //         <div className='flex flex-col justify-center items-start gap-5 uppercase'>
// //             <p >budget</p>
// //         <button className='border w-[140px] h-[50px] rounded-full hover:bg-gray-100'>$500</button>
// //         </div>
// //       </div>
// //       <div className='flex items-start justify-evenly p-5'>
// //      <div className='flex flex-col justify-start items-start gap-5 uppercase'>
// //             <p>Input field</p> 
// //         <input type="text" placeholder='name@gmail.com' className='border w-96 h-12 rounded-full placeholder:pl-5 ' />
// //         </div>
// //       </div>
// //         <div className='flex items-start justify-evenly p-5'>
// //      <div className='flex flex-col justify-start items-start gap-5 uppercase'>
// //             <p>Your Message</p> 
// //           <textarea name="Your Message" placeholder='Your Message' id="" className='border w-96 h-32 placeholder:pl-5 pt-4'></textarea>  
// //         </div>
// //       </div>
// //       <div className='flex items-start justify-evenly p-5'> 
      
// //       <label className="flex items-center gap-2 cursor-pointer select-none text-white">
// //   <input 
// //     type="checkbox"
// //     className="peer border "
// //   />
// //   <span className="h-5 w-5 rounded-md border-2 border-white flex items-center justify-center 
// //                    peer-checked:bg-teal-600 peer-checked:border-teal-600 transition-colors text-white">
// //     ✓
// //   </span>
// //   <span className='text-gray-500'>Send me a copy</span>
// // </label>

// //      <button className="bg-teal-400 hover:bg-teal-500 w-40 h-12 rounded-full  text-white text-lg font-semibold">
// //               Send
// //             </button>

// //       </div>



// //       </div>

// //       </div>
// //     </div>
// //   </div>
// // </div>

// //     </>
// //   )
// // }
// import React from "react";
// import Contactimg from "../assets/contact.png";
// import { Phone, Building2, MessageSquare } from "lucide-react";

// const contactData = {
//   heading: "Let’s Keep in Touch",
//   description:
//     "We have created a new product that will help designers, developers and companies create websites for their startups quickly and easily.",
//   details: [
//     { icon: <Phone />, text: "+1 555 505 5050" },
//     { icon: <MessageSquare />, text: "info@designmodo.com" },
//     {
//       icon: <Building2 />,
//       text: "San Francisco, CA 560 Bush St & 20th Ave, Apt 5 San Francisco, 230909",
//     },
//   ],
//   form: {
//     nameLabel: "Your name",
//     budgetLabel: "Budget",
//     budgetOptions: ["$500", "$1000", "$5000"],
//     emailLabel: "Input field",
//     emailPlaceholder: "name@gmail.com",
//     messageLabel: "Your Message",
//     messagePlaceholder: "Your Message",
//     checkboxLabel: "Send me a copy",
//     buttonText: "Send",
//   },
// };

// export default function Contact() {
//   return (
//     <section className="relative w-full min-h-screen">
//       <img
//         src={Contactimg}
//         alt="Contact background"
//         className="w-full h-full object-cover contrast-125 brightness-100 bg-violet-900 absolute inset-0"
//       />

//       <div className="absolute inset-0 flex items-center justify-center px-6 py-12">
//         <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between w-full max-w-6xl gap-10 bg-opacity-0">
//           <div className="text-white flex-1 space-y-6">
//             <p className="text-4xl md:text-5xl lg:text-6xl font-bold mt-20">
//               {contactData.heading}
//             </p>
//             <p className="text-lg md:text-xl">{contactData.description}</p>
//             {contactData.details.map((item, i) => (
//               <p
//                 key={i}
//                 className="flex items-center gap-3 text-base md:text-xl"
//               >
//                 {item.icon} {item.text}
//               </p>
//             ))}
//           </div>

//           <div className="bg-white rounded-xl p-6 md:p-10 w-full max-w-md flex-1">
//             <div className="flex flex-col md:flex-row gap-6 mb-6">
//               <div className="flex flex-col gap-3 uppercase w-full">
//                 <p>{contactData.form.nameLabel}</p>
//                 <input
//                   type="text"
//                   placeholder="First name"
//                   className="border w-full h-12 rounded-full px-5"
//                 />
//               </div>
//               <div className="flex flex-col gap-3 uppercase w-full">
//                 <p>{contactData.form.budgetLabel}</p>
//                 <select className="border w-full h-12 rounded-full px-4">
//                   {contactData.form.budgetOptions.map((option, i) => (
//                     <option key={i}>{option}</option>
//                   ))}
//                 </select>
//               </div>
//             </div>

//             <div className="flex flex-col gap-3 uppercase mb-6">
//               <p>{contactData.form.emailLabel}</p>
//               <input
//                 type="email"
//                 placeholder={contactData.form.emailPlaceholder}
//                 className="border w-full h-12 rounded-full px-5"
//               />
//             </div>

//             <div className="flex flex-col gap-3 uppercase mb-6">
//               <p>{contactData.form.messageLabel}</p>
//               <textarea
//                 placeholder={contactData.form.messagePlaceholder}
//                 className="border w-full h-32 rounded-lg px-5 py-3"
//               ></textarea>
//             </div>

//             <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//               <label className="flex items-center gap-2 cursor-pointer select-none text-gray-600 text-sm">
//                 <input type="checkbox" className="peer hidden" />
//                 <span className="h-5 w-5 rounded-md border-2 border-gray-400 flex items-center justify-center peer-checked:bg-teal-600 peer-checked:border-teal-600 transition-colors text-white text-xs">
//                   ✓
//                 </span>
//                 {contactData.form.checkboxLabel}
//               </label>
//               <button className="bg-teal-400 hover:bg-teal-500 w-full sm:w-40 h-12 rounded-full text-white text-lg font-semibold">
//                 {contactData.form.buttonText}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import Contactimg from "../assets/contact.png";
import { Phone, Building2, MessageSquare } from "lucide-react";

const contactData = {
  heading: "Let’s Keep in Touch",
  description:
    "We have created a new product that will help designers, developers and companies create websites for their startups quickly and easily.",
  details: [
    { icon: <Phone />, text: "+1 555 505 5050" },
    { icon: <MessageSquare />, text: "info@designmodo.com" },
    {
      icon: <Building2 />,
      text: "San Francisco, CA 560 Bush St & 20th Ave, Apt 5 San Francisco, 230909",
    },
  ],
  form: {
    nameLabel: "Your name",
    budgetLabel: "Budget",
    budgetOptions: ["$500", "$1000", "$5000"],
    emailLabel: "Input field",
    emailPlaceholder: "name@gmail.com",
    messageLabel: "Your Message",
    messagePlaceholder: "Your Message",
    checkboxLabel: "Send me a copy",
    buttonText: "Send",
  },
};

export default function Contact() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center">
      
      <img
        src={Contactimg}
        alt="Contact background"
        className="w-full h-full object-cover contrast-125 brightness-100 absolute inset-0 bg-violet-900"
      />

      {/* Content wrapper */}
      <div className="absolute inset-0 flex items-center justify-center px-4 py-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center w-full max-w-5xl gap-8">
          {/* Left side - Text */}
          <div className="text-white flex-1 space-y-5 text-center lg:text-left">
            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              {contactData.heading}
            </p>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {contactData.description}
            </p>
            <div className="space-y-2">
              {contactData.details.map((item, i) => (
                <p
                  key={i}
                  className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm md:text-base"
                >
                  {item.icon} {item.text}
                </p>
              ))}
            </div>
          </div>

          {/* Right side - Form */}
          <div className="bg-white rounded-xl p-4 sm:p-6 md:p-8 w-full max-w-sm shadow-lg">
            <div className="flex flex-col md:flex-row gap-4 mb-4 md:mb-6">
              <div className="flex flex-col gap-2 w-full">
                <p className="text-xs sm:text-sm">{contactData.form.nameLabel}</p>
                <input
                  type="text"
                  placeholder="First name"
                  className="border w-full h-10 sm:h-11 rounded-full px-3 sm:px-4 text-sm"
                />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <p className="text-xs sm:text-sm">{contactData.form.budgetLabel}</p>
                <select className="border w-full h-10 sm:h-11 rounded-full px-3 sm:px-4 text-sm">
                  {contactData.form.budgetOptions.map((option, i) => (
                    <option key={i}>{option}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-4 md:mb-6">
              <p className="text-xs sm:text-sm">{contactData.form.emailLabel}</p>
              <input
                type="email"
                placeholder={contactData.form.emailPlaceholder}
                className="border w-full h-10 sm:h-11 rounded-full px-3 sm:px-4 text-sm"
              />
            </div>

            <div className="flex flex-col gap-2 mb-4 md:mb-6">
              <p className="text-xs sm:text-sm">{contactData.form.messageLabel}</p>
              <textarea
                placeholder={contactData.form.messagePlaceholder}
                className="border w-full h-24 sm:h-28 rounded-lg px-3 sm:px-4 py-2 text-sm"
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <label className="flex items-center gap-2 cursor-pointer select-none text-gray-600 text-xs sm:text-sm">
                <input type="checkbox" className="peer hidden" />
                <span className="h-4 w-4 rounded-md border-2 border-gray-400 flex items-center justify-center peer-checked:bg-teal-600 peer-checked:border-teal-600 transition-colors text-white text-[10px]">
                  ✓
                </span>
                {contactData.form.checkboxLabel}
              </label>
              <button className="bg-teal-400 hover:bg-teal-500 w-full sm:w-36 h-10 sm:h-11 rounded-full text-white text-sm sm:text-base font-semibold">
                {contactData.form.buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
