// Header Component 
import React from "react";

function Header() {
  return (
    <header className="header">
      <nav>
        <a href="#landing">Home</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
      </nav>
    </header>
  );
}

export default Header;
