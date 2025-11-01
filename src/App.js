import React from "react";
import Header from "./components/Header";
import Landing from "./components/Landing";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./styles/global.css";

function App() {
  return (
    <>
      <Header />
      <Landing />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
