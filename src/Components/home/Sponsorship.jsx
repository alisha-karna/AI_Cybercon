import { stars } from "../../assets";

import Button from "../Button";
import { LeftLine, RightLine } from "../design/Pricing";
import Heading from "../Heading";
import Section from "../Section";
import SponsorshipList from "./SponsorshipList";

export default function Sponsorship() {
  return (
    <Section className="overflow-hidden hidden md:block" id="sponsors">
      <div className="container relative z-2">
        <div className="hidden relative justify-center mb-[6.5rem] lg:flex">
          <img
            loading="lazy"
            src={"/small-sphere.avif"}
            className="relative z-1"
            width={255}
            height={255}
            alt="Sphere"
          />
          <div className="absolute top-1/2 left-1/2 w-[60rem] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <img
              loading="lazy"
              src={stars}
              className="w-full"
              width={950}
              height={400}
              alt="Stars"
            />
          </div>
        </div>

        <Heading
          tag="Sponsorship Opportunities"
          title="Why Sponsor? Steal the Spotlight!"
        />

        <p className="text-center max-w-2xl mx-auto mb-8 text-n-3">
          Want to lead the cybersecurity revolution? Sponsor AI Cybercon Summit
          and:
        </p>

        <div className="relative">
          <SponsorshipList />
          <LeftLine />
          <RightLine />
        </div>
        <div className="w-full mt-16 grid place-items-center">
          <Button className=" " href="/contact">
            Become a Sponsor
          </Button>
        </div>
      </div>
    </Section>
  );
}
