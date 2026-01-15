import React from "react";
import Card from "../Card/Card";
import "./projects.css";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
const Projects = () => {
  useGSAP(() => {
    gsap.from("#para", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#para",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      },
    });

    gsap.from(".slider", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".slider",
        scroll: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      },
    });
  });

  return (
    <div id="projects">
      <h1 id="para">1+ YEARS EXPERIENCED IN PROJECTS</h1>
      <div className="slider">
        {/* projects cards */}

        <Card title="" />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
};
export default Projects;
