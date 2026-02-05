import Arrow from "../assets/svg/Arrow";
import { GradientLight } from "./design/Benefits";
import ClipPath from "../assets/svg/ClipPath";
import benefits from "../constants/benefits";
import Section from "./Section";
import { Link } from "react-router-dom";

const Benefits = () => {
  return (
    <Section id="features" className={"mt-12"}>
      <div className="container relative z-2">
        <h2 className="h2 text-center mb-6">Why You Can't Skip This</h2>

        <p className="text-center text-balance max-w-2xl mx-auto mb-16 text-n-3">
          This is your all-access pass to the cutting edge of cybersecurity.
          Here's why you need to be here and what you'll gain:
        </p>

        <div className="flex flex-wrap gap-10 mb-10 justify-center">
          {benefits.map((item) => (
            <div
              className="block relative  bg-no-repeat bg-[length:100%_100%] md:max-w-[24rem]"
              style={{
                backgroundImage: `url(${item.backgroundUrl})`,
              }}
              key={item.id}
            >
              <div className="relative z-2 flex flex-col min-h-[22rem] p-[2.4rem] pointer-events-none">
                <h5 className="h5 mb-5">{item.title}</h5>
                <p className="body-2 mb-6 text-n-3">{item.text}</p>
                <div className="flex items-center mt-auto">
                  <div
                    className={`rounded-xl size-12 ${item.iconBg} flex items-center justify-center`}
                  >
                    <item.icon size={24} className="text-primary" />
                  </div>
              
                </div>
              </div>

              {item.light && <GradientLight />}

              <div
                className="absolute inset-0.5 b-n-8"
                style={{ clipPath: "url(#benefits)" }}
              >
                <div className="absolute inset-0 opacity-0 transition-opacity hover:opacity-10">
                  {item.imageUrl && (
                    <img
                      loading="lazy"
                      src={item.imageUrl}
                      width={380}
                      height={362}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              <ClipPath />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Benefits;
