import { Link } from "react-router-dom";
import { grid } from "../../assets";
import Button from "../Button";
import Section from "../Section";

const CallToAction = () => {
  return (
    <Section className="overflow-hidden" id="cta">
      <div className="container">
        <div className="relative p-0.5 rounded-3xl bg-conic-gradient">
          <div className="relative p-8 md:p-15 bg-n-8 rounded-[1.4375rem] overflow-hidden">
            <div className="absolute top-0 left-0 max-w-full opacity-40">
              <img
                className="w-full"
                src={grid}
                width={550}
                height={550}
                alt="Grid"
              />
            </div>

            <div className="relative z-1 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-md">
                <h3 className="h3 mb-4 text-center md:text-left">
                  Shape the Future
                </h3>
                <p className="body-1 mb-6 text-n-3 text-center md:text-left">
                  Be the force behind a secure digital world.
                </p>
                <p className="body-2 text-n-1/80 text-center md:text-left">
                  Don't wait—contact us to lock in your sponsorship!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button>
                  <Link to="contact">Contact Us</Link>
                </Button>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 w-64 h-64 blur-[5rem] rounded-full bg-color-1/30 pointer-events-none"></div>
            <div className="absolute -top-6 -left-6 w-64 h-64 blur-[5rem] rounded-full bg-color-2/20 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default CallToAction;
