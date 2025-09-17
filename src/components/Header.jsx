import React from "react";
import Logo from "../assets/logo.svg";
const Header = ({ theme, setTheme }) => {
  return (
    <>
      <header>
        <a href="#">
          <img src={Logo} alt="" width={40} />
          <span>Taskmate</span>
        </a>
        <div>
          <button
            className={theme === "light" ? "active light" : "light"}
            onClick={() => setTheme("light")}
          ></button>
          <button
            className={theme === "medium" ? "active medium" : "medium"}
            onClick={() => setTheme("medium")}
          ></button>
          <button
            className={theme === "dark" ? "active dark" : "dark"}
            onClick={() => setTheme("dark")}
          ></button>
          <button
            className={
              theme === "gradientOne" ? "active gradientOne" : "gradientOne"
            }
            onClick={() => setTheme("gradientOne")}
          ></button>
          <button
            className={
              theme === "gradientTwo" ? "active gradientTwo" : "gradientTwo"
            }
            onClick={() => setTheme("gradientTwo")}
          ></button>
          <button
            className={
              theme === "gradientThree"
                ? "active gradientThree"
                : "gradientThree"
            }
            onClick={() => setTheme("gradientThree")}
          ></button>
        </div>
      </header>
    </>
  );
};

export default Header;
