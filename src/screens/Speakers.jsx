import { grid } from "../assets";
import SEO from "../Components/common/SEO";
import Heading from "../Components/Heading";
import Section from "../Components/Section";
import speakers from "../constants/speakers";

// Expanded speaker list with categories

// Speaker category icons

export default function Speakers() {
  // Structured data for speakers
  const speakersStructuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: speakers.map((speaker, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: speaker.name,
        jobTitle: speaker.title,
        worksFor: {
          "@type": "Organization",
          name: speaker.company,
        },
        image: `https://aicybercon.thinkinevents.org${speaker.image}`,
      },
    })),
  };

  return (
    <>
      <SEO
        title="Expert Speakers | AI & Cybersecurity Leaders"
        description="Meet the brilliant minds behind AI Cybercon Summit 2025. Industry leaders, cybersecurity experts, and AI innovators sharing cutting-edge insights on November 22, 2025."
        keywords="cybersecurity speakers, AI experts, security leaders, tech speakers, Aditya Goenka, cybersecurity professionals, AI innovators, tech conference speakers"
        url="/speakers"
        structuredData={speakersStructuredData}
        canonical="/speakers"
      />

      {/* Your existing Speakers component code */}
      <Section className="pt-40 overflow-hidden" crosses>
        <div className="max-w-6xl mx-auto relative">
          <Heading
            tag="Meet the Experts"
            title="Our Esteemed Speakers"
            text="Insights from the forefront of AI and Cybersecurity innovation."
          />

          <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
            {" "}
            {/* Increased gap */}
            {speakers.map((speaker, index) => (
              <div
                key={index}
                className="group w-full  relative p-0.5 rounded-3xl bg-gradient-to-b from-n-1/10 to-n-1/15 hover:from-color-1/50 hover:to-color-2/50 transition-all duration-300 ease-out transform hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(var(--color-1-rgb),0.3),0_0_35px_rgba(var(--color-2-rgb),0.2)]" // Added transform and enhanced shadow
              >
                <div className="relative h-full p-6 md:p-8 bg-n-8 rounded-[1.4rem] overflow-hidden z-2">
                  {" "}
                  {/* Adjusted padding and rounding */}
                  {/* Grid background */}
                  <div className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity duration-300 pointer-events-none">
                    {" "}
                    {/* Adjusted opacity */}
                    <img
                      src={grid}
                      className="w-full h-full object-cover object-top"
                      width={550}
                      height={550}
                      alt="Grid Background"
                      loading="lazy"
                    />
                  </div>
                  {/* Speaker Content */}
                  <div className="relative z-1 flex flex-col items-center text-center">
                    {/* Increased image size and enhanced border */}
                    <div className="relative size-60 mb-8 rounded-full overflow-hidden border-2 border-n-1/20 group-hover:border-color-1/80 transition-all duration-300 ease-out shadow-md group-hover:shadow-[0_0_15px_rgba(var(--color-1-rgb),0.4)]">
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {/* Enhanced overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {/* Inner glow effect on image */}
                      <div className="absolute inset-0 rounded-full ring-2 ring-inset ring-color-2/30 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-400 ease-out"></div>
                    </div>
                    <h5 className="h5 mb-2 transition-colors duration-300 text-color-1 group-hover:text-color-2">
                      {" "}
                      {/* Increased margin */}
                      {speaker.name}
                    </h5>
                    <p className="body-2 text-n-3 mb-1">{speaker.title}</p>
                    <p className="caption text-n-4">{speaker.company}</p>
                  </div>
                  {/* Enhanced Futuristic glow effect */}
                  <div className="absolute -bottom-5 -right-5 w-40 h-40 blur-3xl rounded-full bg-gradient-radial from-color-2/15 via-color-1/10 to-transparent opacity-0 group-hover:opacity-60 transition-all duration-500 ease-out"></div>
                  {/* Added another subtle glow */}
                  <div className="absolute -top-5 -left-5 w-32 h-32 blur-3xl rounded-full bg-color-1/10 opacity-0 group-hover:opacity-40 transition-all duration-500 ease-out delay-100"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
