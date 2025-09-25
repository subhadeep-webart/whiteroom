"use client";

import styles from "./header.module.scss";
import { useState } from "react";
import { FaBars, FaPlus } from "react-icons/fa";
import NavMenu from "../NavMenu";


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHover, setIsHover] = useState(false);
  const toggleNavBar = () => {
    setIsOpen((prevState) => !prevState);
  }

  return (
    <>

      {/* <header className="fixed top-0 bottom-0 p-4 w-full z-[999999]">
       
      </header> */}
      <div className={styles.nav_hamburger}>
        <button
          type="button"
          className={`${styles.hamburger_button} ${isOpen ? styles.active : ''} ${isHover ? styles.hover_state : ""}`}
          onClick={toggleNavBar}
          onMouseEnter={() => !isOpen && setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >

          <span className={`font-bold ${isOpen ? "opacity-0" : "opacity-100"} transition-opacity duration-[2500ms] ease-in-out`}>MENU</span>
          <div className="relative w-6 h-8">
            <div
              className={`${styles.nav_menu_hamburger_bar} ${styles.top_bar}`}
            ></div>
            <div
              className={`${styles.nav_menu_hamburger_bar} ${styles.bottom_bar}`}
            ></div>
          </div>
        </button>
      </div>
      <NavMenu isOpen={isOpen} toggleNavBar={toggleNavBar} />
    </>

  );
};

export default Header;
