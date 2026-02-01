import React, { useState, useEffect } from "react";

import { close, logo, menu } from "../assets";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      // 768px — это стандартный порог 'md' в Tailwind
      if (window.innerWidth >= 640) {
        setToggle(false);
      }
    };

    // Добавляем слушатель при монтировании
    window.addEventListener("resize", handleResize);

    // Удаляем слушатель при размонтировании (важно для производительности)
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="w-full flex py-6 justify-between items-center navbar">
      {/* Logo img */}
      <img src={logo} alt="hoobank" className="w-[124px] h-[32px]" />

      {/* Navigation Links in Desktop View */}
      <ul className="list-none sm:flex hidden justify-end items-center flex-1">
        {navLinks.map((link) => (
          <li
            key={link.id}
            className={`font-poppins font-normal cursor-pointer text-[16px] ${
              link.id === "clients" ? "mr-0" : "mr-10"
            } text-white`}
          >
            <a href={`#${link.id}`} className="text-white hover:text-gray-300">
              {link.title}
            </a>
          </li>
        ))}
      </ul>

      {/* Close Open img */}
      <div className="sm:hidden flex justify-end items-center">
        <img
          src={toggle ? close : menu}
          alt="menu"
          className="w-[24px] h-[24px] object-contain"
          onClick={() => setToggle((prev) => !prev)}
        />
      </div>

      {/* Navigation Links in Mobile View */}
      {}
      <div
        className={`${
          toggle ? "flex" : "hidden"
        } p-6 bg-black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] rounded-xl sidebar`}
      >
        <ul className="list-none flex flex-col justify-end items-center flex-1">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`font-poppins font-normal cursor-pointer text-[16px] ${
                link.id === "clients" ? "mr-0" : "mb-4"
              } text-white`}
            >
              <a
                href={`#${link.id}`}
                className="text-white hover:text-gray-300"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
