// import React from "react";
// import myForm from "../assets/Form.jpg";

// function Form() {
//   return (
//     <div className="relative w-screen h-screen flex gap-20 items-center justify-center">
//       <div className="absolute top-0 left-0 w-full h-full bg-purple-900 z-0">
//         <img
//           src={myForm}
//           alt=""
//           className="absolute top-0 left-0 w-full h-full object-cover opacity-90 brightness-50 contrast-100 saturate-200 z-10"
//         />
//       </div>
//       <div className="relative z-10 text-white w-[400px] h-[220px] font-dmSans font-bold text-[53px] leading-[52px] tracking-[-0.4px] mb-[100px] ">
//         <p className="mb-10">
//           We solve digital problems with an outstanding creative flare
//         </p>
//         <p className="text-[16px] max-w-[300px] leading-relaxed">
//           We have created a new product that will help designers, developers and
//           companies create websites for their startups quickly and easily.
//         </p>
//       </div>

//       <div className="w-[470px] h-[550px] border relative z-10 rounded-xl bg-white">
//         <div className="w-full h-[60px] flex justify-evenly gap-4 items-center  text-semibold uppercase border-b-2">
//           <p>Login</p>
//           <p>Signup</p>
//         </div>
//         <div className="flex flex-col items-center">
//           <input
//             type="text"
//             placeholder="your email"
//             className="border w-[330px] h-[50px] rounded-full mt-10 pl-4 
//                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
//           />
//           <input
//             type="password"
//             placeholder="your password"
//             className="border w-[330px] h-[50px] rounded-full mt-6 pl-4 
//                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
//           />
//           <button className="border w-[330px] h-[50px] rounded-full mt-10 text-white bg-teal-400 pl-4 ">
//             Create An Account
//           </button>
//         </div>
//         <div class="flex items-center mt-10 px-8">
//           <div class="flex-grow border-t border-gray-300 "></div>
//           <span class="flex-shrink mx-4 text-gray-400">or</span>
//           <div class="flex-grow border-t border-gray-300"></div>
//         </div>
//         <div className="flex items-center justify-center">
//           <button className="border w-[330px] h-[50px] rounded-full mt-10 text-white bg-blue-500 pl-4  hover:bg-blue-600">
//             Login Via Twitter
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Form;
import React from "react";
import myForm from "../assets/Form.jpg";

function Form() {
  return (
    <div className="relative w-screen min-h-screen flex flex-col lg:flex-row lg:gap-20 items-center justify-center px-5 lg:px-0 py-10">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full bg-purple-900 z-0">
        <img
          src={myForm}
          alt=""
          className="absolute top-0 left-0 w-full h-full object-cover opacity-90 brightness-50 contrast-100 saturate-200 z-10"
        />
      </div>

      {/* Left Text Section */}
      <div className="relative z-10 text-white w-full lg:w-[400px] font-dmSans font-bold text-[36px] sm:text-[42px] lg:text-[53px] leading-[42px] sm:leading-[48px] lg:leading-[52px] tracking-[-0.4px] mb-10 lg:mb-[100px]">
        <p className="mb-6 sm:mb-8">
          We solve digital problems with an outstanding creative flare
        </p>
        <p className="text-[14px] sm:text-[16px] leading-relaxed max-w-full lg:max-w-[300px]">
          We have created a new product that will help designers, developers and
          companies create websites for their startups quickly and easily.
        </p>
      </div>

      {/* Right Form Section */}
      <div className="w-full sm:w-[470px] h-auto lg:h-[550px] border relative z-10 rounded-xl bg-white p-5 sm:p-8">
        {/* Tabs */}
        <div className="w-full h-[60px] flex justify-evenly gap-4 items-center text-semibold uppercase border-b-2">
          <p>Login</p>
          <p>Signup</p>
        </div>

        {/* Inputs */}
        <div className="flex flex-col items-center mt-6">
          <input
            type="text"
            placeholder="your email"
            className="border w-full sm:w-[330px] h-[50px] rounded-full mt-6 pl-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
          />
          <input
            type="password"
            placeholder="your password"
            className="border w-full sm:w-[330px] h-[50px] rounded-full mt-4 sm:mt-6 pl-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
          />
          <button className="border w-full sm:w-[330px] h-[50px] rounded-full mt-6 sm:mt-10 text-white bg-teal-400">
            Create An Account
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center mt-6 sm:mt-10 px-4 sm:px-8">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-2 sm:mx-4 text-gray-400">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Twitter Button */}
        <div className="flex items-center justify-center mt-6 sm:mt-10">
          <button className="border w-full sm:w-[330px] h-[50px] rounded-full text-white bg-blue-500 hover:bg-blue-600">
            Login Via Twitter
          </button>
        </div>
      </div>
    </div>
  );
}

export default Form;
