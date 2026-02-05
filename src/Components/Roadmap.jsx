import { grid } from "../assets";
import Button from "./Button";
import { Gradient } from "./design/Roadmap";
import Heading from "./Heading";
import Section from "./Section";
import Tagline from "./Tagline";

const Roadmap = () => {
  const roadmap = [
    {
      id: "1",
      title: "Explosive Keynotes",
      text: "Get fired up by cybersecurity visionaries sharing bold insights on AI's role in securing tomorrow.",
      venue: "Main Stage",
      format: "Presentation",
      imageUrl: "/roadmap/image-1.avif",
      colorful: true,
    },
    {
      id: "2",
      title: "Fraud-Fighting Firepower",
      text: "Uncover how AI obliterates deepfakes and synthetic identities with real-world wins.",
      venue: "Demo Hall",
      format: "Live Demo",
      imageUrl: "/roadmap/image-2.avif",
      colorful: false,
    },
    {
      id: "3",
      title: "Startup Showdown",
      text: "Witness rising AI and cybersecurity stars pitch solutions that'll blow your mind.",
      venue: "Innovation Stage",
      format: "Pitch",
      imageUrl: "/roadmap/image-3.avif",
      colorful: false,
    },
    {
      id: "4",
      title: "Networking Nirvana",
      text: "Forge epic connections over coffee, cocktails, or virtual chats with the industry's elite.",
      venue: "Throughout Venue",
      format: "Networking",
      imageUrl: "/roadmap/image-4.avif",
      colorful: true,
    },
  ];
  return (
    <Section className="overflow-hidden hidden md:block" id="roadmap">
      <div id="schedule" className="container md:pb-10">
        <Heading tag="Event Schedule" title="Can't-Miss Highlights" />

        <div className="relative grid gap-6 md:grid-cols-2 md:gap-4 md:pb-[7rem]">
          {roadmap.map((item) => {
            return (
              <div
                className={`md:flex even:md:translate-y-[7rem] p-0.25 rounded-[2.5rem] ${
                  item.colorful ? "bg-conic-gradient" : "bg-n-6"
                }`}
                key={item.id}
              >
                <div className="relative p-8 bg-n-8 rounded-[2.4375rem] overflow-hidden xl:p-15">
                  <div className="absolute top-0 left-0 max-w-full">
                    <img
                      className="w-full"
                      src={grid}
                      width={550}
                      height={550}
                      loading="lazy"
                      alt="Grid"
                    />
                  </div>
                  <div className="relative z-1">
                    <div className="flex items-center justify-between max-w-[27rem] mb-8 md:mb-20">
                      <Tagline>{item.venue}</Tagline>

                      <div className="flex items-center px-4 py-1 bg-n-1 rounded text-n-8">
                        <div className="tagline">{item.format}</div>
                      </div>
                    </div>

                    <div className="mb-10  ">
                      <img
                        loading="lazy"
                        className="w-full max-w-sm mx-auto"
                        src={item.imageUrl}
                        alt={item.title}
                      />
                    </div>
                    <p className="h4 mb-4">{item.title}</p>
                    <p className="body-2 text-n-4">{item.text}</p>
                  </div>
                </div>
              </div>
            );
          })}

          <Gradient />
        </div>

        <div className="flex justify-center mt-12 md:mt-15 xl:mt-20">
          <Button href="/agenda">View our Agenda</Button>
        </div>
      </div>
    </Section>
  );
};

export default Roadmap;
