import { useRef } from "react";
import { ScrollParallax } from "react-just-parallax";
import Button from "../Button";
import { BackgroundCircles, BottomLine, Gradient } from "../design/Hero";
import Section from "../Section";

import { Brain, Lock, Shield, Zap } from "lucide-react";
import Notification from "../Notification";
import BharatBusinessTechAwards from "./BharatBusinessTechAwards";
import Metrics from "./Metrics";
const Hero = () => {
  const parallaxRef = useRef(null);
  return (
    <Section
      className="pt-40 mt-0.5 "
      crosses
      crossesOffset="lg:translate-y-[5.25rem]"
      customPaddings
      id="hero"
    >
      <div className="container relative" ref={parallaxRef}>
        <div className="relative z-1 max-w-5xl mx-auto text-center mb-[4rem] md:mb-20 lg:mb:[6rem]">
          <h1 className="h1 leading-[1.4] mb-16">
            Explore the Future of{" "}
            <span className="text-color-1">AI & Cybersecurity</span> on{" "}
            <span className="relative text-white font-bold inline-block">
              April 11{" "}
              <img
                src={"/hero/curve.avif"}
                loading="lazy"
                className="absolute top-full left-0 w-full lg:-mt-1.5 "
                alt="curve"
              />
            </span>
          </h1>
          <p className="text-lg lg:text-xl lg:leading-9 max-w-4xl mx-auto my-6 text-n-2 lg:my-8">
            Join us at AI Cybercon Summit 2026, the premier convergence of
            cybersecurity and AI innovation. In Bangalore, discover
            cutting-edge solutions to combat digital threats and shape the
            future of security.
          </p>
          <Button href="/book-now" white>
            Grab your spot
          </Button>
        </div>
        <div className="relative max-w-[23rem] mx-auto md:max-w-5xl xl:mb-24">
          <div className="relative z-1 p-0.5 rounded-2xl bg-conic-gradient">
            <div className="relative bg-n-8 rounded-[1rem]">
              <div className="h-[1.4rem] bg-n-10 rounded-t-[0.9rem]" />
              <div className="aspect-[33/40] rounded-b-[0.9rem] overflow-hidden md:aspect-[688/490] lg:aspect-[1024/490]">
                <img
                  src={"/hero/robot.avif"}
                  className="w-full scale-[1.7] translate-y-[8%] md:scale-[1] md:-translate-y-[10%] lg:-translate-y-[23%]"
                  width={1024}
                  height={490}
                  alt="AI"
                  fetchpriority="high"
                />

                <ScrollParallax isAbsolutelyPositioned>
                  <div className=" absolute  left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:w-[28rem] md:-translate-x-1/2 flex items-center h-[3.5rem] px-6 bg-n-8/80 rounded-[1.7rem] text-base">
                    <div className="w-5 h-5 mr-4 text-color-1">
                      <Shield className="w-full h-full animate-pulse" />
                    </div>
                    Threat detection active
                  </div>
                </ScrollParallax>

                <ScrollParallax isAbsolutelyPositioned>
                  <ul className="hidden absolute -left-[5.5rem] bottom-[7.5rem] px-1 py-1 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl xl:flex">
                    {[
                      <Shield className="text-color-1" />,
                      <Lock className="text-color-2" />,
                      <Zap className="text-color-3" />,
                      <Brain className="text-color-4" />,
                    ].map((icon, index) => (
                      <li className="p-5" key={index}>
                        {icon}
                      </li>
                    ))}
                  </ul>
                </ScrollParallax>

                <ScrollParallax isAbsolutelyPositioned>
                  <Notification
                    className="hidden absolute -right-[5.5rem] bottom-[11rem] w-[18rem] xl:flex"
                    title="Security breach prevented"
                  />
                </ScrollParallax>
              </div>
            </div>

            <Gradient />
          </div>
          <div className="absolute -top-[54%] left-1/2 w-[234%] -translate-x-1/2 md:-top-[46%] md:w-[138%] lg:-top-[104%]">
            <img
              src={"/hero/hero-background.avif"}
              className="w-full"
              loading="lazy"
              width={1440}
              height={1800}
              alt="hero"
            />
          </div>

          <BackgroundCircles />
        </div>
        <BharatBusinessTechAwards />
        <Metrics className="hidden relative z-10 mt-20 lg:block" />
      </div>

      <BottomLine />
    </Section>
  );
};

export default Hero;
