import Button from "./Button";
import Section from "./Section";
import { LeftCurve, RightCurve } from "./design/Collaboration";
import { Shield, Users, Globe, Lock, Database, Code } from "lucide-react";

const Collaboration = () => {
  const collabContent = [
    {
      id: "0",
      icon: Shield,
      title: "Security Titans Network",
      text: "Connect with C-suite executives and cybersecurity leaders securing global enterprises.",
    },
    {
      id: "1",
      icon: Users,
      title: "AI & Fraud Fighters Hub",
    },
    {
      id: "2",
      icon: Globe,
      title: "Global Innovation Community",
    },
  ];

  return (
    <Section crosses>
      <div className="container lg:flex">
        <div className="max-w-[25rem]">
          <h2 className="h2 mb-4 md:mb-8">
            Connect with Cyber Experts
          </h2>

          <ul className="max-w-[22rem] mb-10 md:mb-14">
            {collabContent.map((item) => (
              <li className="mb-3 py-3" key={item.id}>
                <div className="flex items-center">
                  <div className="w-6 h-6 text-color-1">
                    <item.icon size={24} />
                  </div>
                  <h6 className="body-2 ml-5">{item.title}</h6>
                </div>
                {item.text && (
                  <p className="body-2 mt-3 text-n-4">{item.text}</p>
                )}
              </li>
            ))}
          </ul>

          <Button href={'/book-now'}>Reserve Your Spot</Button>
        </div>

        <div className="lg:ml-auto xl:w-[38rem] mt-4">
          <p className="body-2 mb-8 text-n-4 md:mb-16 lg:mb-32 lg:w-[22rem] lg:mx-auto">
            AI Cybercon Summit unites cybersecurity titans, AI mavericks, fraud
            slayers, policy visionaries, and startup stars in a dynamic
            environment designed for game-changing collaborations.
          </p>

          <div className="relative left-1/2 flex w-[calc(100vw-16px)] sm:w-[20rem] md:w-[22rem] aspect-square border border-n-6 rounded-full -translate-x-1/2 scale-75 sm:scale-90 md:scale-100">
            <div className="flex w-60 aspect-square m-auto border border-n-6 rounded-full">
              <div className="w-[6rem] aspect-square m-auto p-[0.2rem] bg-conic-gradient rounded-full">
                <div className="flex items-center justify-center w-full h-full bg-n-8 rounded-full">
                  <Shield size={48} className="text-color-1" />
                </div>
              </div>
            </div>

            <ul>
              {[
                { icon: Lock, rotate: 0, title: "Security" },
                { icon: Database, rotate: 45, title: "Data" },
                { icon: Code, rotate: 90, title: "Code" },
                { icon: Users, rotate: 135, title: "Teams" },
                { icon: Globe, rotate: 180, title: "Global" },
                { icon: Shield, rotate: 225, title: "Defense" },
                { icon: Database, rotate: 270, title: "Privacy" },
                { icon: Code, rotate: 315, title: "AI" },
              ].map((app, index) => (
                <li
                  key={index}
                  className={`absolute top-0 left-1/2 h-1/2 -ml-[1.6rem] origin-bottom rotate-${app.rotate}`}
                >
                  <div
                    className={`relative -top-[1.6rem] flex w-[3.2rem] h-[3.2rem] bg-n-7 border border-n-1/15 rounded-xl -rotate-${app.rotate}`}
                  >
                    <app.icon className="m-auto text-color-1" size={24} />
                  </div>
                </li>
              ))}
            </ul>

            <LeftCurve />
            <RightCurve />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Collaboration;
