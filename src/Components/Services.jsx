import Section from "./Section";
import Heading from "./Heading";
import { check, gradient } from "../assets";

import { Shield, Lock, AlertTriangle, Users } from "lucide-react";

const Services = () => {
  const summitBenefits = [
    "AI-powered threat detection",
    "Fraud-busting breakthroughs",
    "Adversarial AI defenses",
  ];
  return (
    <Section id="why-attend">
      <div className="container">
        <Heading
          title="Why AI Cybercon Summit is a Must-Attend"
          text="This is India's boldest stage for AI-driven cybersecurity and fraud prevention. We're going Beyond the Breach, uniting experts to tackle the world's toughest digital threats."
        />

        <div className="relative">
          <div className="relative z-1 flex items-center h-[39rem] mb-5 p-8 border border-n-1/10 rounded-3xl overflow-hidden lg:p-20 xl:h-[46rem]">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none md:w-3/5 xl:w-auto">
              <img loading="lazy"
                className="w-full h-full object-cover md:object-right"
                width={800}
                alt="Cybersecurity Experts"
                height={730}
                src={"/services/service-1.avif"}
              />
            </div>
            <div className="relative z-1 max-w-[17rem] ml-auto">
              <h4 className="h4 mb-4">Big Ideas, Bigger Impact</h4>
              <p className="body-2 mb-[3rem] text-n-3">
                Dive into cutting-edge strategies aligned with India's Digital
                Personal Data Protection Rules (2025).
              </p>
              <ul className="body-2">
                {summitBenefits.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start py-4 border-t border-n-6"
                  >
                    <img loading="lazy" alt="Check circular Icon" width={24} height={24} src={check} />
                    <p className="ml-4">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:w-[31rem] md:-translate-x-1/2 flex items-center h-[3.5rem] px-6 bg-n-8/80 rounded-[1.7rem] text-base">
              <div className="w-5 h-5 mr-4 text-color-1">
                <Shield className="w-full h-full animate-pulse" />
              </div>
              Join the cybersecurity revolution
            </div>
          </div>

          <div className="relative z-1 grid gap-5 lg:grid-cols-2">
            <div className="relative min-h-[39rem] border border-n-1/10 rounded-3xl overflow-hidden">
              <div className="absolute inset-0">
                <img loading="lazy"
                  src="/services/global-stage.avif"
                  className="h-full w-full object-cover"
                  width={630}
                  height={750}
                  alt="Global Security Network"
                />
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-b from-n-8/0 to-n-8/90 lg:p-15">
                <h4 className="h4 mb-4">Global Stage</h4>
                <p className="body-2 mb-[3rem] text-n-3">
                  Join a worldwide community of innovators from across
                  industries shaping the future of digital security.
                </p>
              </div>
            </div>

            <div className="p-4 bg-n-7 rounded-3xl overflow-hidden lg:min-h-[46rem]">
              <div className="py-12 px-4 xl:px-8">
                <h4 className="h4 mb-4">Be Part of the Action</h4>
                <p className="body-2 mb-[2rem] text-n-3">
                  Experience jaw-dropping keynotes, hands-on workshops, and
                  networking that sparks epic collaborations.
                </p>

                <ul className="flex items-center justify-between">
                  {[Shield, Lock, AlertTriangle, Users].map((Icon, index) => (
                    <li
                      key={index}
                      className={`rounded-2xl flex items-center justify-center ${
                        index === 2
                          ? "w-[3rem] h-[3rem] p-0.25 bg-conic-gradient md:w-[4.5rem] md:h-[4.5rem]"
                          : "flex w-10 h-10 bg-n-6 md:w-15 md:h-15"
                      }`}
                    >
                      <div
                        className={
                          index === 2
                            ? "flex items-center justify-center w-full h-full bg-n-7 rounded-[1rem]"
                            : ""
                        }
                      >
                        <Icon size={24} className="text-color-1" />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative h-[20rem] rounded-xl overflow-hidden md:h-[25rem]">
                <div className="absolute inset-0 bg-gradient-to-b from-n-7 from-15%  to-transparent z-10"></div>
                <img loading="lazy"
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=550&q=80"
                  className="w-full h-full object-cover"
                  width={520}
                  height={400}
                  alt="Cybersecurity Workshop"
                />
              </div>
            </div>
          </div>
          <Gradient />
        </div>
      </div>
    </Section>
  );
};

export default Services;

const Gradient = () => {
  return (
    <div className="absolute top-0 -left-[10rem] w-[56.625rem] h-[56.625rem] opacity-50 mix-blend-color-dodge pointer-events-none">
      <img loading="lazy"
        className="absolute top-1/2 left-1/2  -translate-x-1/2 -translate-y-1/2"
        src={gradient}
        width={1417}
        height={1417}
        alt="Gradient"
      />
    </div>
  );
};
