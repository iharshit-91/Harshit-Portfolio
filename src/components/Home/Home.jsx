import React from "react";
import "./Home.css";
import profile1 from "../../assets/profile1.png";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
const home = () => {
  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from(".line1", {
      y: 80,
      duration: 1,
      opacity: 0,
    });

    tl1.from(".line2", {
      y: 80,
      duration: 1,
      opacity: 0,
    });

    tl1.from(".line3", {
      y: 80,
      duration: 1,
      opacity: 0,
    });

    gsap.from(".righthome img", {
      x: 200,
      duration: 1,
      opacity: 0,
    });
  });

  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedet">
          <div className="line1">I'm</div>
          <div className="line2">HARSHIT MAURYA</div>
          <div className="line3">Full Stack Developer</div>
          <button>HIRE ME</button>
        </div>
      </div>
      <div className="righthome">
        <img src={profile1} alt="PROFILE PHOTO" />
      </div>
    </div>
  );
};

export default home;
