import React, { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsNavOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      const navEl = document.querySelector("nav");
      const navHeight = navEl ? navEl.getBoundingClientRect().height : 0;
      // compute top position minus navbar height (plus small gap)
      const top =
        section.getBoundingClientRect().top +
        window.pageYOffset -
        navHeight -
        8;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        isScrolled
          ? "bg-primary/50 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="text-white py-5 flex justify-between items-center">
        <div className="text-lg font-semibold cursor-pointer">
          <span className="text-accent">&lt;</span>
          <span className="text-white">Khushi</span>
          <span className="text-accent">/</span>
          <span className="text-white">Mohammd</span>
          <span className="text-accent">&gt;</span>
        </div>

        {/* menu items */}
        <ul className="hidden md:flex space-x-8 text-gray-300">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer hover:text-accent ${
                activeSection === item.id ? "text-accent" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* linkedin and github icons */}
        <div className="hidden md:flex space-x-4">
          <a
            href="https://github.com/khushi-mohammd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-accent"
          >
            <FaGithub size={24} />
          </a>

          <a
            href="https://www.linkedin.com/in/khushimohammd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-accent"
          >
            <FaLinkedin size={24} />
          </a>
        </div>

        {/* small screen menu icon */}
        <div className="md:hidden">
          {isNavOpen ? (
            <FiX
              className="text-3xl text-accent cursor-pointer"
              onClick={() => setIsNavOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-accent cursor-pointer"
              onClick={() => setIsNavOpen(true)}
            />
          )}
        </div>
      </div>

      {/* small screen menu items */}
      {isNavOpen && (
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-primary/50 backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
            {menuItems.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-white ${
                  activeSection === item.id ? "text-accent" : ""
                }`}
              >
                <button onClick={() => handleMenuItemClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}

            <div className="flex space-x-4">
              <a
                href="https://github.com/khushi-mohammd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/khushimohammd"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
