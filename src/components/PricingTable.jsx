// // import React from 'react';
// // import Pricingimg from '../assets/PricingTable.png';

// // function PricingTable() {
// //   return (
// //     <div className="relative w-full h-screen">
// //       <img
// //         src={Pricingimg}
// //         alt="Pricing Background"
// //         className="w-full h-full object-cover brightness-90 contrast-100"
// //       />
// //       <div className="absolute top-20 w-full text-center text-white z-10">
// //         <p className='text-4xl font-bold pb-4'>Plans & Pricing</p>
// //         <p className='text-lg max-w-lg mx-auto text-start'>
// //           Startup Framework is free forever — you only pay for custom domain hosting or to export your site.
// //         </p>
// //       </div>
// //       <div className="absolute inset-0 flex items-center justify-center mt-56">
// //         <div className="flex space-x-6">
// //           <div className="max-w-auto h-auto p-20 rounded-lg border flex flex-col items-center justify-center">
// //             <p className='text-white font-bold uppercase text-3xl  pb-5'>Starter</p>
// //             <p className='text-white font-bold text-2xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span> 9.99 <sup>$</sup></p>
// //             <p className='text-white font-semibold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>
// //             2 GB of space</p>
// //             <p className='text-white font-semibold text-xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>14 days of backups</p>
// //             <p className='text-white font-semibold text-xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Client billing</p>
// //             <p className='text-white font-semibold text-xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Remote access</p>
// //             <p className='text-white font-semibold text-xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Custom domain</p>
// //             <p className='text-gray-800 text-lg pb-3'>24 hours support</p>
// //             <p className='text-gray-800 text-lg pb-3'>Admin tools</p>
// //             <p className='text-gray-800 text-lg pb-3'>Collaboration tools</p>
// //             <p className='text-gray-800 text-lg  pb-14'>User management</p>
// //             <button className='p-5 text-center rounded-full w-56 border'>Get Started</button>
// //           </div>

// //           <div className="max-w-auto h-auto p-20  rounded-lg border flex flex-col items-center justify-center">
// //             <p className='text-white font-bold uppercase text-3xl pb-5'>Professional</p>
// //             <p className='text-white font-bold text-2xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>19.99 <sup>$</sup></p>
// //             <p className='text-white font-bold text-2xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span> 2 GB of space</p>
// //             <p className='text-white font-bold text-2xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span> 14 days of backups</p>
// //             <p className='text-white font-bold text-2xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span> Social integrations</p>
// //             <p className='text-white font-bold text-2xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span> Client billing</p>
// //             <p className='text-white font-bold text-2xl pb-5'><span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span> Remote access</p>
// //             <p className='text-gray-800 text-lg pb-3'>Custom domain</p>
// //             <p className='text-gray-800 text-lg pb-3'>24 hours support</p>
// //             <p className='text-gray-800 text-lg pb-3'>Collaboration tools</p>
// //             <p className='text-gray-800 text-lg pb-14'>User management</p>
// //             <button className='p-5 text-center rounded-full w-56 text-white font-bold font-xl bg-pink-600'>Get Started</button>
// //           </div>

// //           <div className="max-w-auto h-auto p-20  rounded-lg border flex flex-col items-center justify-center">
// //             <p className='text-white font-bold uppercase text-3xl pb-5'>Team</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>9.99 <sup>$</sup></p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>2 GB of space</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>14 days of backups</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Client billing</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Remote access</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Custom domain</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>24 hours support</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Admin tools</p>
// //             <p className='text-white font-bold text-xl pb-5'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>Collaboration tools</p>
// //             <p className='text-white font-bold text-xl pb-14'> <span className="text-green-500 pr-2" style={{ fontWeight: '900', fontFamily: 'Arial Black, sans-serif', fontSize: '18px' }}>✓</span>User management</p>
// //             <button className='p-5 text-center border w-56 rounded-full text-white font-bold font-xl'>Get Started</button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default PricingTable;
// import React from 'react';
// import Pricingimg from '../assets/PricingTable.png';

// function PricingTable() {
//   return (
//     <div className="relative w-full h-screen">
//       {/* Background Image */}
//       <img
//         src={Pricingimg}
//         alt="Pricing Background"
//         className="w-full h-full object-cover brightness-90 contrast-100"
//       />

//       {/* Heading */}
//       <div className="absolute top-10 sm:top-20 w-full text-center text-white z-10 px-4 sm:px-0">
//         <p className='text-2xl sm:text-3xl lg:text-4xl font-bold pb-2 sm:pb-4'>Plans & Pricing</p>
//         <p className='text-sm sm:text-base lg:text-lg max-w-md sm:max-w-lg mx-auto text-center sm:text-start'>
//           Startup Framework is free forever — you only pay for custom domain hosting or to export your site.
//         </p>
//       </div>

//       {/* Pricing Cards */}
//       <div className="absolute inset-0 flex items-start justify-center pt-48 sm:pt-56 px-4 sm:px-0">
//         <div className="flex flex-col sm:flex-row flex-wrap gap-6 sm:gap-8 justify-center">

//           {/* Starter */}
//           <div className="flex-1 min-w-[250px] max-w-sm p-6 sm:p-10 rounded-xl border flex flex-col items-center justify-center bg-black/30">
//             <p className='text-white font-bold uppercase text-xl sm:text-3xl pb-2 sm:pb-5'>Starter</p>
//             <p className='text-white font-bold text-lg sm:text-2xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 9.99 <sup>$</sup>
//             </p>
//             <p className='text-white font-semibold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 2 GB of space
//             </p>
//             <p className='text-white font-semibold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 14 days of backups
//             </p>
//             <p className='text-white font-semibold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Client billing
//             </p>
//             <p className='text-white font-semibold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Remote access
//             </p>
//             <p className='text-white font-semibold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Custom domain
//             </p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-2 sm:pb-3'>24 hours support</p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-2 sm:pb-3'>Admin tools</p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-2 sm:pb-3'>Collaboration tools</p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-4 sm:pb-6'>User management</p>
//             <button className='p-3 sm:p-5 w-40 sm:w-56 text-white font-bold rounded-full border mt-2 sm:mt-4'>Get Started</button>
//           </div>

//           {/* Professional */}
//           <div className="flex-1 min-w-[250px] max-w-sm p-6 sm:p-10 rounded-xl border flex flex-col items-center justify-center bg-black/30">
//             <p className='text-white font-bold uppercase text-xl sm:text-3xl pb-2 sm:pb-5'>Professional</p>
//             <p className='text-white font-bold text-lg sm:text-2xl pb-2 sm:pb-5 text-center'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 19.99 <sup>$</sup>
//             </p>
//             <p className='text-white font-bold text-lg sm:text-2xl pb-2 sm:pb-5 text-center'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 2 GB of space
//             </p>
//             <p className='text-white font-bold text-lg sm:text-2xl pb-2 sm:pb-5 text-center'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 14 days of backups
//             </p>
//             <p className='text-white font-bold text-lg sm:text-2xl pb-2 sm:pb-5 text-center'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Social integrations
//             </p>
//             <p className='text-white font-bold text-lg sm:text-2xl pb-2 sm:pb-5 text-center'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Client billing
//             </p>
//             <p className='text-white font-bold text-lg sm:text-2xl pb-2 sm:pb-5 text-center'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Remote access
//             </p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-2 sm:pb-3'>Custom domain</p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-2 sm:pb-3'>24 hours support</p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-2 sm:pb-3'>Collaboration tools</p>
//             <p className='text-gray-300 text-sm sm:text-lg pb-4 sm:pb-6'>User management</p>
//             <button className='p-3 sm:p-5 w-40 sm:w-56 text-white font-bold rounded-full bg-pink-600 mt-2 sm:mt-4'>Get Started</button>
//           </div>

//           {/* Team */}
//           <div className="flex-1 min-w-[250px] max-w-sm p-6 sm:p-10 rounded-xl border flex flex-col items-center justify-center bg-black/30">
//             <p className='text-white font-bold uppercase text-xl sm:text-3xl pb-2 sm:pb-5'>Team</p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 9.99 <sup>$</sup>
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 2 GB of space
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 14 days of backups
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Client billing
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Remote access
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Custom domain
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> 24 hours support
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Admin tools
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-2 sm:pb-5'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> Collaboration tools
//             </p>
//             <p className='text-white font-bold text-sm sm:text-xl pb-4 sm:pb-6'>
//               <span className="text-green-500 pr-2 font-bold">✓</span> User management
//             </p>
//             <button className='p-3 sm:p-5 w-40 sm:w-56 text-white font-bold rounded-full border mt-2 sm:mt-4'>Get Started</button>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default PricingTable;
import React from 'react';
import Pricingimg from '../assets/PricingTable.png';

const plans = [
  {
    name: "Starter",
    price: "9.99",
    currency: "$",
    features: [
      "2 GB of space",
      "14 days of backups",
      "Client billing",
      "Remote access",
      "Custom domain",
    ],
    extra: ["24 hours support", "Admin tools", "Collaboration tools", "User management"],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "19.99",
    currency: "$",
    features: [
      "2 GB of space",
      "14 days of backups",
      "Social integrations",
      "Client billing",
      "Remote access",
    ],
    extra: ["Custom domain", "24 hours support", "Collaboration tools", "User management"],
    highlighted: true,
  },
  {
    name: "Team",
    price: "29.99",
    currency: "$",
    features: [
      "2 GB of space",
      "14 days of backups",
      "Client billing",
      "Remote access",
      "Custom domain",
      "24 hours support",
      "Admin tools",
      "Collaboration tools",
      "User management",
    ],
    highlighted: false,
  },
];

function PricingTable() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Background Image */}
      <img
        src={Pricingimg}
        alt="Pricing Background"
        className="absolute inset-0 w-full h-full object-cover brightness-90 contrast-100"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-white px-4 py-12">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold">Plans & Pricing</p>
          <p className="mt-4 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Startup Framework is free forever — you only pay for custom domain hosting or to export your site.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 w-full max-w-6xl">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`flex flex-col items-center rounded-xl border p-6 sm:p-8 lg:p-10 bg-black/40 ${
                plan.highlighted ? " border-white scale-105" : ""
              }`}
            >
              {/* Plan Name */}
              <p className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase mb-4">{plan.name}</p>

              {/* Price */}
              <p className="text-lg sm:text-2xl font-bold mb-6">
                <span className="text-green-400 font-bold">✓</span> {plan.price} <sup>{plan.currency}</sup>
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-6 w-full text-center">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="text-sm sm:text-base lg:text-lg font-semibold text-white flex items-center justify-center"
                  >
                    <span className="text-green-400 font-bold mr-2">✓</span> {feature}
                  </li>
                ))}

                {/* Extra Features (faded) */}
                {plan.extra?.map((extra, i) => (
                  <li
                    key={i}
                    className="text-sm sm:text-base lg:text-lg text-gray-300 flex items-center justify-center"
                  >
                    {extra}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                className={`px-6 py-3 sm:px-8 sm:py-4 rounded-full w-full font-bold transition ${
                  plan.highlighted
                    ? "bg-white text-pink-600 hover:bg-gray-200"
                    : "border text-white hover:bg-white hover:text-black"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PricingTable;
