// src/components/TwoSections.jsx
import React from "react";
import zohaibImage from "/assets/zohaibFarooq84.png"; // ✅ make sure file is in /public/assets

export default function TwoSections() {
  return (
    <section className="bg-gradient-to-b from-slate-100 via-slate-200 to-slate-300 py-16">
      {/* Title Section */}
      <div className="max-w-6xl mx-auto px-6 text-center mb-16">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Welcome to{" "}
          <span className="text-red-700 underline decoration-red-500">
            Traffic Police Karachi
          </span>
        </h1>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
          The Sindh Police in pursuit of its mission, believes in providing quality
          service with the highest possible degree of excellence, based upon the
          principles of professionalism and dedication.
        </p>
      </div>

      {/* Message Section */}
      <div className="w-full bg-gradient-to-r from-[#93c5fd]/60 via-[#fca5a5]/30 to-[#f87171]/60 py-14">
        {/* 💡 To increase space between image and text: adjust gap-x-24 (try gap-x-32 or gap-x-40) */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.5fr] items-center px-12 gap-x-24">
          {/* Left Image */}
          <div className="flex justify-center">
            <div className="border-[3px] border-white shadow-xl overflow-hidden w-[300px] h-[320px]">
              <img
                src={zohaibImage}
                alt="DIGP"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Right Text */}
          <div className="text-left text-gray-900">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-red-700">
              Message Of Muhammad Zohaib Farooq, PSP, QPM, &amp; Bar, PPM, T.st
            </h2>

            <p className="font-bold mb-2 text-gray-800">
              To the General Public and Police Officials,
            </p>
            <p className="text-gray-800 mb-4 leading-relaxed text-lg">
              As the DIGP Traffic Karachi, I extend my warm regards to all citizens
              and dedicated police officials of our vibrant city. Our collective goal
              is to create a safer and more efficient traffic system that benefits
              everyone. Achieving this requires cooperation, adherence to traffic laws,
              and a shared commitment to improving our city's roads.
            </p>

            <p className="font-bold mb-2 text-gray-800">To the General Public:</p>
            <p className="text-gray-800 leading-relaxed text-lg">
              Your role is crucial in making Karachi’s roads safer. By following traffic
              rules, driving responsibly, and being considerate of other road users, you
              contribute significantly to reducing accidents and traffic congestion.
              Simple actions like obeying speed limits, using seat belts, and avoiding
              mobile phone use while driving can make a substantial difference.
              Remember, road safety is a shared responsibility and key to our
              community’s well-being.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}