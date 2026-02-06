import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero3DSection = () => {
  const sectionRef = useRef(null);
  const modelRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

//   useEffect(() => {

//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         start: "top top",
//         end: "+=2000",
//         scrub: true,
//         pin: true,
//       }
//     });

//     // 3D rotate
//     tl.to(modelRef.current, {
//       rotateY: 360,
//       rotateX: 180,
//       ease: "none"
//     });

//     ScrollTrigger.refresh();   // important

//     // left reveal
//     gsap.from(leftRef.current, {
//       x: -150,
//       opacity: 0,
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         start: "top center",
//         end: "bottom center",
//         scrub: true
//       }
//     });

//     // right reveal
//     gsap.from(rightRef.current, {
//       x: 150,
//       opacity: 0,
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         start: "top center",
//         end: "bottom center",
//         scrub: true
//       }
//     });

//   }, []);

useEffect(() => {
  let ctx = gsap.context(() => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2000",
        scrub: true,
        pin: true,
        anticipatePin: 1
      }
    });

    tl.to(modelRef.current, {
      rotateY: 360,
      rotateX: 180,
      ease: "none"
    });

  }, sectionRef);

  return () => ctx.revert();

}, []);

  return (
    <section ref={sectionRef} className="hero-section">
      <div className="hero-wrapper">

        <div ref={leftRef} className="hero-left">
          <h2>Powerful Performance</h2>
          <p>Experience next level design and animation.</p>
        </div>

        <div className="hero-center">
          <div ref={modelRef} className="hero-3d"></div>
        </div>

        <div ref={rightRef} className="hero-right">
          <h2>Modern Technology</h2>
          <p>Scroll to explore smooth interactions.</p>
        </div>

      </div>
    </section>
  );
};

export default Hero3DSection;