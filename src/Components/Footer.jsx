import React from "react";
import { Link } from "react-router-dom";
import { WhatsappIcon } from "../assets/icons";
import { socials } from "../constants";
import navLinks from "../constants/navLinks";
import Section from "./Section";
const Footer = () => {
  return (
    <Section crosses className="!px-0 !py-10">
      <div className="container">
        <div className="flex flex-col lg:flex-row justify-between gap-12 pb-12 border-b border-n-6 items-start">
          <div className="lg:w-1/3">
            <div className="mb-4">
              <img
                src="/logo-text.avif"
                alt="AI Cybercon Summit Logo"
                className="h-14 w-auto" // Increased logo size
                loading="lazy"
              />
            </div>
            <p className="text-n-3 mb-4 text-base max-w-md">
              India's boldest stage for AI-driven cybersecurity and fraud
              prevention.
            </p>
            <p className="text-color-1 font-semibold mb-4 text-lg">
              April 11, 2026 in Bangalore, India
            </p>
            {/* Email removed */}
          </div>

          <div className="flex flex-col space-y-4 lg:space-y-0 lg:flex-row lg:items-center lg:space-x-10">
            {navLinks.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className="text-n-3 hover:text-color-1   duration-300 font-medium relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-color-1 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex sm:justify-between justify-center items-center gap-10 max-sm:flex-col pt-8">
          <p className="caption text-n-4 lg:block">
            © {new Date().getFullYear()} AI Cybercon Summit. All rights
            reserved.
          </p>

          <div className="flex gap-6 flex-wrap">
            <a
              href={"https://api.whatsapp.com/send?phone=9875980752"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-11 h-11 bg-n-7 rounded-full transition-all duration-300 hover:bg-n-6 hover:text-color-1 hover:scale-110"
            >
              <WhatsappIcon className="w-5 h-5" />
              <span className="sr-only">Whatsapp</span>
            </a>
            {socials.map((item) => (
              <Link
                key={item.id}
                to={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-11 h-11 bg-n-7 rounded-full transition-all duration-300 hover:bg-n-6 hover:text-color-1 hover:scale-110"
              >
                <item.icon className="w-5 h-5" />
                <span className="sr-only">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Footer;
