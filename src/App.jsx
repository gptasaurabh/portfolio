import React, { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CustomCursor from "./components/CustomCursor";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import Achivement from "./components/Achivement";
import ContactSection from "./components/ContactSection"
import {MySkillset} from "./components/Skills";
const App = () => {
  useEffect(() => {
    // register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Refresh ScrollTrigger when the page is fully loaded
    ScrollTrigger.refresh();

    // clean up ScrollTrigger on component unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Header />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      
      <MySkillset />
      <Achivement/>
      <ContactSection />
      
    </>
  );
};

export default App;
