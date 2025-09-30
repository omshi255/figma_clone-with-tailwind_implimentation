
// import React from "react";
// import { motion } from "framer-motion";
// import { Parallax } from "react-scroll-parallax";

// export default function ContentSection() {
//   return (
//     <section
//       className="relative min-h-screen flex items-center justify-center text-center px-6"
//       style={{
//         backgroundImage:
//           "url('https://i.pinimg.com/originals/2e/b1/94/2eb1940c65787496ec5a91b8e4dc1f20.gif')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm" />

//       {/* Content */}
//       <Parallax speed={-15}>
//         <div className="relative z-10 max-w-4xl text-white">
//           {/* Subheading */}
//           <motion.p
//             initial={{ opacity: 0, y: -20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             data-aos="fade-down"
//             className="uppercase text-sm tracking-[0.3em] mb-4 text-indigo-200"
//           >
//             Free Sample
//           </motion.p>

//           {/* Heading */}
//           <motion.h1
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1 }}
//             viewport={{ once: true }}
//             data-aos="zoom-in"
//             className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg"
//           >
//             Powerful Generator <br className="hidden sm:block" /> and Free Figma
//             Sources
//           </motion.h1>

//           {/* Paragraph */}
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1 }}
//             viewport={{ once: true }}
//             data-aos="fade-up"
//             className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto"
//           >
//             Startup Framework contains components and complex blocks which can
//             easily be integrated into almost any design. All components are made
//             in the same style, reusable across projects, giving you hundreds of
//             ready-made solutions.
//           </motion.p>
//         </div>
//       </Parallax>
//     </section>
//   );
// }
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContentSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    // Animate heading on scroll
    gsap.fromTo(
      section.querySelector("h1"),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: "top 80%", // when top of section hits 80% of viewport
          toggleActions: "play none none none",
        },
      }
    );

    // Animate paragraph on scroll
    gsap.fromTo(
      section.querySelector("p"),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );

    // Optional: Add parallax-like background animation
    gsap.to(section, {
      backgroundPosition: "50% 30%",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center text-center px-6"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/originals/2e/b1/94/2eb1940c65787496ec5a91b8e4dc1f20.gif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm" />

      {/* Content */}
      <Parallax speed={-15}>
        <div className="relative z-10 max-w-4xl text-white">
          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="uppercase text-sm tracking-[0.3em] mb-4 text-indigo-200"
          >
            Free Sample
          </motion.p>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg"
          >
            Powerful Generator <br className="hidden sm:block" /> and Free Figma
            Sources
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto"
          >
            Startup Framework contains components and complex blocks which can
            easily be integrated into almost any design. All components are made
            in the same style, reusable across projects, giving you hundreds of
            ready-made solutions.
          </motion.p>
        </div>
      </Parallax>
    </section>
  );
}
