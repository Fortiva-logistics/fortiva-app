"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      image: "/hero1.jpeg",
      title: "Fortiva Logistics",
      subtitle: "Global Shipping. Zero Compromise.",
      desc: "Premium logistics, secure storage, and real-time tracking.",
    },
    {
      image: "/hero2.jpeg",
      title: "Precision Delivery",
      subtitle: "Speed Meets Security.",
      desc: "Enterprise-grade logistics across 40+ countries.",
    },
    {
      image: "/hero3.jpeg",
      title: "Fortiva Network",
      subtitle: "Trusted Worldwide.",
      desc: "Global logistics partner with secure operations.",
    },
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-black text-white overflow-x-hidden">

      {/* HERO */}
<section className="relative w-full h-screen bg-black overflow-hidden">

  {slides.map((slide, i) => (
    <div
      key={i}
      className={`absolute inset-0 transition-opacity duration-1000 ${
        i === current ? "opacity-100 z-20" : "opacity-0 z-0"
      }`}
    >
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        sizes="100vw"
        priority={i === 0}
        className="object-cover"
      />
    </div>
  ))}

  {/* OVERLAY */}
  <div className="absolute inset-0 bg-black/40 z-10" />

  {/* HEADER (MOVED INSIDE) */}
  <div className="absolute top-0 left-0 right-0 z-[100] flex items-center justify-between p-6">
    <button
      type="button"
      onClick={() => {
        console.log("MENU CLICKED");
        setMenuOpen(true);
      }}
      className="bg-black/60 px-4 py-2 rounded-lg text-4xl cursor-pointer"
    >
      ☰
    </button>
  </div>

  {/* HERO CONTENT (MOVED INSIDE) */}
  <div className="relative z-30 h-full flex flex-col justify-center items-center text-center px-6">
    <h1 className="text-5xl md:text-7xl font-bold">
      {slides[current].title}
    </h1>

    <p className="mt-4 text-xl md:text-2xl opacity-90">
      {slides[current].subtitle}
    </p>

    <p className="mt-4 max-w-2xl text-lg opacity-75">
      {slides[current].desc}
    </p>

    <div className="mt-8 flex gap-4 flex-wrap justify-center">
      <a
        href="/tracking"
        className="px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition inline-block"
      >
        Track Shipment
      </a>

      <a
        href="/login"
        className="px-6 py-3 border border-white rounded-xl hover:bg-white hover:text-black transition"
      >
        Login
      </a>
    </div>
  </div>

</section>

      {/* MENU */}
{menuOpen && (
  <div className="fixed inset-0 z-[9999]">

    <div
      className="absolute inset-0 bg-black/70"
      onClick={() => setMenuOpen(false)}
    />

    <div className="absolute top-0 right-0 h-screen w-[300px] bg-black border-l border-zinc-800 p-8">

      <button
        type="button"
        onClick={() => setMenuOpen(false)}
        className="text-4xl mb-10"
      >
        ✕
      </button>

      <div className="flex flex-col gap-8 text-2xl">
  <a
    href="#about"
    className="text-white hover:text-blue-500 transition-colors duration-300"
  >
    About
  </a>

  <a
    href="#services"
    className="text-white hover:text-blue-500 transition-colors duration-300"
  >
    Services
  </a>

  <a
    href="#reviews"
    className="text-white hover:text-blue-500 transition-colors duration-300"
  >
    Reviews
  </a>

  <a
    href="#contact"
    className="text-white hover:text-blue-500 transition-colors duration-300"
  >
    Contact
  </a>
</div>

    </div>
  </div>
)}

      {/* ABOUT */}
<section
  id="about"
  className="py-24 px-6 bg-slate-300"
>
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

  <div>

  <div className="flex flex-wrap justify-center gap-6 mb-10 px-4">
  {[
    "/about1.jpg",
    "/about2.jpg",
    "/about3.jpg",
    "/about10.jpg",
    "/about11.jpg",
    "/about12.jpg",
  ].map((img, i) => (
    <img
      key={i}
      src={img}
      className="w-40 sm:w-56 md:w-64 rounded-3xl shadow-2xl transition-transform duration-500 hover:scale-110 cursor-pointer"
      alt=""
    />
  ))}
</div>

  {/* GALLERY */}
  <div className="grid grid-cols-3 gap-4">

    <img src="/about4.jpg" alt="" className="w-full h-40 object-cover rounded-2xl" />
    <img src="/about5.jpg" alt="" className="w-full h-40 object-cover rounded-2xl" />
    <img src="/about6.jpg" alt="" className="w-full h-40 object-cover rounded-2xl" />
    <img src="/about7.jpg" alt="" className="w-full h-40 object-cover rounded-2xl" />
    <img src="/about8.jpg" alt="" className="w-full h-40 object-cover rounded-2xl" />
    <img src="/about9.jpg" alt="" className="w-full h-40 object-cover rounded-2xl" />

  </div>

</div>
    {/* TEXT */}
<div>

  <img
    src="/about13.jpg"
    alt="Fortiva Logistics"
    className="w-full h-[300px] object-cover rounded-3xl shadow-xl mb-8"
  />

  <h2 className="text-5xl font-bold mb-8 text-black">
    About Fortiva Logistics
  </h2>

  <p className="text-lg text-gray-700 leading-9">
    Fortiva Logistics provides dependable international shipping,
    warehousing, cargo management, and real-time tracking solutions.
    Our global network allows businesses and individuals to move goods
    efficiently, securely, and on schedule.
  </p>

</div>

  </div>
</section>

      {/* SERVICES */}
<section
  id="services"
  className="py-24 px-6 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white"
>

  {/* Heading */}
  <h2 className="text-4xl font-bold text-center mb-4">
    Our Services
  </h2>

  <p className="text-center text-slate-300 mb-16">
    Global logistics solutions built for speed, safety, and precision
  </p>

  {/* Cards */}
  <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

    {/* CARD 1 */}
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl hover:scale-[1.03] transition">
      <h3 className="text-2xl font-semibold mb-4">
        Global Shipping
      </h3>
      <p className="text-slate-200 leading-7">
        Secure worldwide transportation with fast delivery schedules and full reliability across 40+ countries.
      </p>
    </div>

    {/* CARD 2 */}
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl hover:scale-[1.03] transition">
      <h3 className="text-2xl font-semibold mb-4">
        Warehousing
      </h3>
      <p className="text-slate-200 leading-7">
        Modern storage facilities with real-time inventory control and secure handling systems.
      </p>
    </div>

    {/* CARD 3 */}
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl hover:scale-[1.03] transition">
      <h3 className="text-2xl font-semibold mb-4">
        Real-Time Tracking
      </h3>
      <p className="text-slate-200 leading-7">
        Live shipment visibility from dispatch to delivery with accurate updates and notifications.
      </p>
    </div>

  </div>
</section>

      {/* REVIEWS */}
      <section
        id="reviews"
       className="py-24 px-6 bg-gray-200 text-black"
      >
        <h2 className="text-4xl font-bold text-center mb-16">
          Client Reviews
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white border border-gray-300 p-8 rounded-2xl shadow-lg">
            <p>
              "Outstanding logistics support. Every shipment arrived exactly
              when expected."
            </p>

            <h4 className="mt-4 font-bold">
              Sarah K.
            </h4>
          </div>

          <div className="bg-white border border-gray-300 p-8 rounded-2xl shadow-lg">
            <p>
              "Excellent tracking system and professional customer service."
            </p>

            <h4 className="mt-4 font-bold">
              James M.
            </h4>
          </div>

          <div className="bg-white border border-gray-300 p-8 rounded-2xl shadow-lg">
            <p>
              "Fortiva has become our trusted logistics partner worldwide."
            </p>

            <h4 className="mt-4 font-bold">
              Michael T.
            </h4>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="bg-gray-200 py-12 text-center border-t border-gray-300 text-black"
      >
        <h3 className="text-2xl font-bold mb-4">
          Fortiva Logistics
        </h3>

        <p className="text-gray-400">
          Global Shipping • Secure Storage • Real-Time Tracking
        </p>

        <p className="mt-6 text-sm text-gray-500">
          © 2026 Fortiva Logistics. All rights reserved.
        </p>
      </footer>

    </main>
  );
}