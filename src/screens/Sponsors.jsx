import Heading from "../Components/Heading";
import Section from "../Components/Section";
import sponsors from "../constants/sponsors";

const cardBase =
  "group relative flex items-center justify-center px-6 py-8 rounded-xl border border-n-6 bg-white transition-colors overflow-hidden";

const featuredCardBase =
  "group relative flex items-center justify-center px-4 py-8 rounded-xl border-2 border-n-6 bg-white transition-colors overflow-hidden shadow-lg";

const LogoCard = ({ item }) => {
  return (
    <a href={item.url} target="_blank" rel="noreferrer" className={cardBase}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-conic-gradient transition-opacity" />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <img
          loading="lazy"
          src={item.logo}
          alt={item.name}
          className="max-h-10 md:max-h-12 xl:max-h-24 2xl:max-h-32 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
        />
        {/* {item.status && (
          <span className="text-xs md:text-sm text-n-4 font-medium">
            {item.status}
          </span>
        )} */}
      </div>
    </a>
  );
};

const FeaturedLogoCard = ({ item }) => {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className={featuredCardBase}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-conic-gradient transition-opacity" />
      <div className="relative z-10 flex flex-col items-center gap-3">
        <img
          loading="lazy"
          src={item.logo}
          alt={item.name}
          className="max-h-16 md:max-h-20 xl:max-h-32 2xl:max-h-48 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
        />
        {item.status && (
          <span className="text-sm md:text-base text-n-4 font-medium">
            {item.status}
          </span>
        )}
      </div>
    </a>
  );
};

const SupportingPartnerCard = ({ item }) => {
  const cardContent = (
    <div className={cardBase}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-conic-gradient transition-opacity" />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <img
          loading="lazy"
          src={item.logo}
          alt={item.name || "Supporting Partner"}
          className="max-h-10 md:max-h-12 xl:max-h-24 2xl:max-h-32 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
        />
      </div>
    </div>
  );

  return item.url ? (
    <a href={item.url} target="_blank" rel="noreferrer">
      {cardContent}
    </a>
  ) : (
    cardContent
  );
};

export default function Sponsors() {
  const featuredSponsors = {
    name: "Paralok",
    url: "https://paralok.com/",
    logo: "/logos/paralok.avif",
  };

  const supportingPartners = [
    {
      name: "Supporting Partner 1",
      logo: "/logos/supporting-1.png",
    },
    {
      name: "Supporting Partner 2",
      logo: "/logos/supporting-2.png",
    },
    {
      name: "Supporting Partner 3",
      logo: "/logos/supporting-3.png",
    },
    {
      name: "Supporting Partner 4",
      logo: "/logos/supporting-4.png",
    },
  ];

  return (
    <Section id="sponsors" crosses>
      <div className="container">
        <Heading
          title="Our Sponsors"
          text="A huge thank you to the brands and communities powering AI Cybercon Summit."
        />
        <div className="mb-8 flex justify-center">
          <div className="w-full max-w-md">
            <FeaturedLogoCard item={featuredSponsors} />
          </div>
        </div>
        <div className="grid md:grid-cols-2    gap-6">
          {sponsors.map((s) => (
            <LogoCard key={s.name} item={s} />
          ))}
        </div>

        {/* Supporting Partners Section */}
        <div className="mt-16">
          <Heading
            title="Supporting Partners"
            text="Thank you to our supporting partners for their valuable contribution."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {supportingPartners.map((partner, index) => (
              <SupportingPartnerCard key={index} item={partner} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
