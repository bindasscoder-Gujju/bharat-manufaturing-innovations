import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PinSection({ children }) {
  const sectionRef = useRef();

  useEffect(() => {
    const el = sectionRef.current;

    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: true,
        anticipatePin: 1
      }
    });
  }, []);

  return (
    <section ref={sectionRef} className="pin-section">
      {children}
    </section>
  );
}
