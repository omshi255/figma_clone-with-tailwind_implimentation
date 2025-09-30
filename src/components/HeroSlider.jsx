"use client"; // Optional if using Next.js
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ParallaxProvider, Parallax } from "react-scroll-parallax";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    heading: "startup 3",
    title: "Forget About Code",
    subtitle:
      "Startup Framework gives you complete freedom over your creative process — you don’t have to think about any technical aspects. There are no limits and absolutely no coding.",
    button: "Create an Account",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  },
  {
    heading: "startup 3",
    title: "Build Fast, Launch Faster",
    subtitle:
      "Use pre-designed blocks and components to create landing pages in minutes. Perfect for startups and creators.",
    button: "Get Started",
    image:
      "https://images.unsplash.com/photo-1647445170143-6062d99ce28a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    heading: "startup 3",
    title: "Launch Quickly with Ease",
    subtitle: "Save time and focus on your product — the framework handles the rest.",
    button: "Start Free Trial",
    image:
      "https://images.unsplash.com/photo-1708874463383-b82ec94c2226?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function HeroSlider() {
  return (
    <ParallaxProvider>
      <div className="relative h-screen w-full">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          loop
          className="h-full w-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div
                className="h-screen w-full flex flex-col justify-center items-center text-center px-6 relative"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Dark overlay for text visibility */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content with Parallax */}
                <div className="relative z-10 max-w-3xl text-white">
                  <Parallax speed={10}>
                    <h3 className="text-4xl md:text-3xl font-400 mb-4">
                      {slide.heading}
                    </h3>
                  </Parallax>
                  <Parallax speed={20}>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                      {slide.title}
                    </h1>
                  </Parallax>
                  <Parallax speed={30}>
                    <p className="text-lg md:text-xl mb-6">{slide.subtitle}</p>
                  </Parallax>
                  <Parallax speed={15}>
                    <button className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition">
                      {slide.button}
                    </button>
                  </Parallax>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Swiper Pagination & Navigation Styling */}
        <style>
          {`
          .swiper-pagination {
            bottom: 300px !important;
          }
          .swiper-pagination-bullet {
            background: #fff;
            opacity: 0.6;
          }
          .swiper-pagination-bullet-active {
            background: #6366f1; /* Indigo */
            opacity: 1;
          }
          .swiper-button-next, .swiper-button-prev {
            color: #fff;
            transition: 0.3s;
          }
          .swiper-button-next:hover, .swiper-button-prev:hover {
            color: #6366f1;
          }
        `}
        </style>
      </div>
    </ParallaxProvider>
  );
}
