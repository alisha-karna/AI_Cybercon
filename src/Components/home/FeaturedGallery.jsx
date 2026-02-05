import Section from "../Section";
import Heading from "../Heading";
import Button from "../Button";
import { grid } from "../../assets";
import { Shield, Zap, Lock, Brain } from "lucide-react";
import { LeftLine, RightLine } from "../design/Pricing";

const galleryItems = [
    {
      id: 1,
      category: "networking",
      title: "Global Security Leaders Summit",
      description: "C-suite executives from Fortune 500 companies",
      image: "/gallery/5.avif",
      icon: Shield,
      color: "color-1",
    },
    {
      id: 2,
      category: "workshops",
      title: "AI-Powered Threat Detection",
      description: "Live demonstration of advanced neural networks detection",
      image: "/gallery/15.avif",
      icon: Lock,
      color: "color-4",
    },
     {
       id: 3,
       category: "networking",
       title: "Hackers & Defenders Meetup",
       description: "Collaborative discussion on ethical hacking",
       image: "/gallery/21.avif",
       icon: Brain,
       color: "color-4"
     },
  ];
const FeaturedGallery = () => {
  return (
    <Section className="overflow-hidden" id="gallery-preview">
      <div className="container">
        <Heading
          tag="Event Preview"
          title="Glimpse of Last Summit"
          text="See highlights from our previous events and prepare for an even more immersive experience this year."
        />
        <div className="relative">
          {" "}
          <LeftLine />
          <RightLine />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="group relative p-0.5 rounded-3xl bg-gradient-to-b from-n-1/10 to-n-1/5 hover:from-color-1/40 hover:to-color-2/40 duration-300 hover:scale-[1.02] hover:shadow-lg"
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
                      className={`bg-${item.color}/10 group-hover:bg-${item.color}/20 flex items-center justify-center w-16 h-16 mb-8 rounded-full backdrop-blur transition-all duration-300 group-hover:scale-110`}
                    >
                      <item.icon className={`size-8 text-${item.color}`} />
                    </div>

                    <div className="mb-8 aspect-[16/10] rounded-xl overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                             loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h5 className="h5 mb-2 transition-colors duration-300 group-hover:text-color-1">
                      {item.title}
                    </h5>
                    <p className="body-2 text-n-3">{item.description}</p>

                    <div className="mt-6 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <Button className="w-full" href="/gallery">
                        View Details
                      </Button>
                    </div>
                  </div>

                  <div className="absolute -bottom-2 -right-2 w-24 h-24 blur-xl rounded-full bg-color-1/30 opacity-0 group-hover:opacity-100 group-hover:w-32 group-hover:h-32 transition-all duration-700"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-10">
          <Button href="/gallery">View Full Gallery</Button>
        </div>
      </div>
    </Section>
  );
};

export default FeaturedGallery;
