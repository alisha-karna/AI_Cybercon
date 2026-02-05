import { Shield, Zap, Users } from "lucide-react";
 

const SponsorshipList = () => {
  const sponsorBenefits = [
    {
      id: "0",
      title: "Showcase Your Tech",
      description:
        "Demo your AI and cybersecurity solutions to 1,900+ decision-makers.",
      icon: <Shield className="size-8 text-color-1" />,
      color: "text-color-1",
      features: [
        "Prime exhibition space in high-traffic areas",
        "30-minute tech demo slot on our Innovation Stage",
        "Dedicated product showcase in our mobile app",
        "One-on-one meetings with key decision-makers",
      ],
    },
    {
      id: "1",
      title: "Make Power Moves",
      description: "Network with top executives, startups, and regulators.",
      icon: <Users className="size-8 text-color-2" />,
      color: "text-color-2",
      features: [
        "VIP networking lounge access for your team",
        "Invitation to exclusive speakers' dinner",
        "Moderation opportunity at a panel discussion",
        "Private meeting room access during the summit",
      ],
    },
    {
      id: "2",
      title: "Skyrocket Your Brand",
      description:
        "Dominate our X, LinkedIn, and media campaigns for global exposure.",
      icon: <Zap className="size-8 text-color-3" />,
      color: "text-color-3",
      features: [
        "Logo placement on all summit materials",
        "Feature in our global digital marketing campaign",
        "Branded interview shared across social channels",
        "Press release inclusion and media introductions",
      ],
    },
  ];

  return (
    <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
      {sponsorBenefits.map((item) => (
        <div
          key={item.id}
          className="flex-1 px-7 py-8 md:p-10 bg-n-8 border border-n-6 rounded-[2rem] flex flex-col hover:border-n-5/50 transition-colors"
        >
          <div className="flex items-center gap-5 mb-8">
            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-n-7/80">
              {item.icon}
            </div>
            <h4 className={`text-2xl font-medium ${item.color}`}>{item.title}</h4>
          </div>

          <p className="text-base md:text-lg mb-10 min-h-[3.5rem] md:min-h-[4rem] text-n-1/60 font-light">
            {item.description}
          </p>

          <ul className="mb-10 flex-grow space-y-1">
            {item.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-start py-3 border-t border-n-6"
              >
                <div
                  className={`w-2 h-2 mt-2 rounded-full ${item.color}`}
                ></div>
                <p className="text-sm md:text-base ml-4 font-light">{feature}</p>
              </li>
            ))}
          </ul>

       
        </div>
      ))}
    </div>
  );
};

export default SponsorshipList;
