import Section from "../Section";
import Heading from "../Heading";
import {
  Shield,
  Brain,
  CreditCard,
  Scale,
  Rocket,
  ChevronRight,
} from "lucide-react";
import { grid } from "../../assets";

const Attendees = () => {
  const attendeeTypes = [
    {
      id: "1",
      icon: <Shield strokeWidth={1.5} className="size-10 text-color-1" />,
      iconBackgroundClass: "bg-color-1/10  group-hover:bg-color-1/20",
      title: "Cybersecurity Titans",
      description: "Top executives securing global enterprises.",
    },
    {
      id: "2",
      icon: <Brain strokeWidth={1.5} className="size-10 text-color-2" />,
      iconBackgroundClass: "bg-color-2/10 group-hover:bg-color-2/20",
      title: "AI Mavericks",
      description: "Researchers pushing the limits of artificial intelligence.",
    },
    {
      id: "3",
      icon: <CreditCard strokeWidth={1.5} className="size-10 text-color-3" />,
      iconBackgroundClass: "bg-color-3/10 group-hover:bg-color-3/20",
      title: "Fraud Slayers",
      description: "Fintech and banking pros battling scams with AI firepower.",
    },
    {
      id: "4",
      icon: <Scale strokeWidth={1.5} className="size-10 text-color-4" />,
      iconBackgroundClass: "bg-color-4/10 group-hover:bg-color-4/20",
      title: "Policy Visionaries",
      description: "Regulators crafting the rules for a secure digital age.",
    },
    {
      id: "5",
      icon: <Rocket strokeWidth={1.5} className="size-10 text-color-1" />,
      iconBackgroundClass: "bg-color-5/10 group-hover:bg-color-5/20",
      title: "Startup Stars",
      description:
        "Bold innovators pitching groundbreaking AI and cybersecurity solutions.",
    },
  ];

  return (
    <Section className="overflow-hidden">
      <div id="attendees" className="container">
        <Heading
          tag="Network with the Best"
          title="Who's in the Arena?"
          text="Get ready to network with a powerhouse crowd:"
        />

        <div className="relative mt-12 md:mt-16 flex flex-wrap justify-center gap-6 lg:justify-evenly">
          {attendeeTypes.map((type, index) => (
            <div
              key={type.id}
              className={`group w-full sm:w-[calc(50%-12px)] lg:w-[calc(33%-12px)] relative p-0.5 rounded-3xl bg-gradient-to-b ${
                index % 2 === 0
                  ? "from-n-1/10 to-n-1/5"
                  : "from-n-1/5 to-n-1/10"
              } hover:from-color-1/40 hover:to-color-2/40   duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-color-1/20`}
            >
              <div className="relative h-full p-8 bg-n-8 rounded-[1.4375rem] overflow-hidden z-2">
                <div className="absolute top-0 left-0 max-w-full opacity-40">
                  <img
                    loading="lazy"
                    className="w-full"
                    src={grid}
                    width={550}
                    height={550}
                    alt="Grid"
                  />
                </div>
                <div className="relative z-1">
                  <div
                    className={` ${type.iconBackgroundClass}  flex items-center justify-center w-16 h-16 mb-8 rounded-full   backdrop-blur   transition-all duration-300 group-hover:scale-110`}
                  >
                    {type.icon}
                  </div>
                  <h5 className="h5 mb-4 transition-colors duration-300 group-hover:text-color-1">
                    {type.title}
                  </h5>
                  <p className="body-2 text-n-3">{type.description}</p>

                  <div className="mt-6 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button className="text-xs uppercase tracking-wider font-bold text-color-1 flex items-center gap-2">
                      Book Slot
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                <div className="absolute -bottom-2 -right-2 w-24 h-24 blur-xl rounded-full bg-color-1/30 opacity-0 group-hover:opacity-100 group-hover:w-32 group-hover:h-32 transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Attendees;
