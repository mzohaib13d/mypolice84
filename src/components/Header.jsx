import React from "react";
import spLogo from "../assets/sp_logo.png";
import { FaFacebookF, FaInstagram, FaTimes } from "react-icons/fa";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About Us", href: "#" },
  { name: "Welfare", href: "#" },
  { name: "Traffic Sections", href: "#" },
  { name: "Transfer Orders", href: "#" },
  { name: "Jobs", href: "#" },
  { name: "Contact Us", href: "#" },
];

const MarqueeText = () => (
  <div className="flex-1 overflow-hidden whitespace-nowrap">
    <div className="animate-marquee pl-full">
      <span className="pr-12">
        Repair Maintenance and Operate Sindh Police Radio Service FM 88.6. →
        Cancellation of Tender. → Transfer and Posting Order of Record Keepers,
        Mangopir, Machko and Mithadar Traffic Section. → Transfer and Posting
        Order of Section Officer, Azizabad and TPX Traffic Section text.
      </span>
      <span className="pr-12">
        Repair Maintenance and Operate Sindh Police Radio Service FM 88.6. →
        Cancellation of Tender. → Transfer and Posting Order of Record Keepers,
        Mangopir, Machko and Mithadar Traffic Section. → Transfer and Posting
        Order of Section Officer, Azizabad and TPX Traffic Section text.
      </span>
    </div>
  </div>
);

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-[100]">
      {/* New Wrapper Div for Full Height Semi-Transparent Background */}
      <div className="bg-black/80 backdrop-blur-sm shadow-lg w-full">
        {/* 🔴 Red Announcement Bar - Retaining the 70% width, aligned to right */}
        <div className="bg-[#b30000] text-white font-semibold py-[6px] w-[70%] ml-auto">
          <div className="max-w-[1600px] mx-auto flex items-center justify-between px-6">
            <div className="flex items-center flex-grow overflow-hidden text-[15px]">
              <div className="flex-shrink-0 pr-3 uppercase tracking-wide font-bold">
                Latest Announcements |
              </div>
              <MarqueeText />
            </div>
            {/* <div className="pl-4 text-[13px] whitespace-nowrap">
              → Tender Notice for "Repair Maintenance..."
            </div> */}
          </div>
        </div>

        {/* ⚫ Main Navigation Bar - Now only containing the navigation content */}
        <nav className="text-white w-full">
          <div className="max-w-[1600px] mx-auto px-6">
            <div className="flex justify-between items-center h-[72px]">
              {/* Logo Section */}
              <div className="flex items-center space-x-3">
                <a href="#" className="flex items-center space-x-3">
                  <img
                    src={spLogo}
                    alt="Sindh Police Logo"
                    className="h-[68px] w-auto object-contain"
                  />
                  <div className="hidden sm:block leading-tight">
                    <p className="text-[20px] font-extrabold tracking-wide">
                      SINDH POLICE
                    </p>
                    <p className="text-[11px] text-gray-300 -mt-1 tracking-widest">
                      PROUD TO SERVE
                    </p>
                  </div>
                </a>
              </div>

              {/* Nav Links */}
              <div className="hidden lg:flex items-center space-x-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-[14px] font-medium hover:text-gray-300 border-b-2 border-transparent hover:border-white transition duration-300"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Social Media Icons */}
              <div className="flex items-center space-x-4 text-[22px]">
                <a
                  href="#"
                  className="hover:text-blue-500 transition-colors duration-300"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#"
                  className="hover:text-pink-500 transition-colors duration-300"
                >
                  <FaInstagram />
                </a>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-300"
                >
                  <FaTimes />
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}