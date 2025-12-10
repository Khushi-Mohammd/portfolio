import React from "react";
import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const LINKEDIN_LINK = import.meta.env.VITE_LINKEDIN_LINK;
  const GITHUB_LINK = import.meta.env.VITE_GITHUB_LINK;
  const INSTAGRAM_LINK = import.meta.env.VITE_INSTAGRAM_LINK;

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-accent">Khushi Mohammd</h2>

        {/* navbar links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { id: "about", label: "About" },
            { id: "skills", label: "Skills" },
            { id: "projects", label: "Projects" },
            { id: "education", label: "Education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-accent text-sm sm:text-base my-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* social media icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            {
              icon: <FaLinkedin />,
              link: LINKEDIN_LINK,
            },
            { icon: <FaGithub />, link: GITHUB_LINK },
            {
              icon: <FaInstagram />,
              link: INSTAGRAM_LINK,
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-accent transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* copyright text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Khushi Mohammd. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
