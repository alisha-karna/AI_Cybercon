import { Shield, Users, Globe, Brain } from "lucide-react";
import CountUp from "react-countup";

const metrics = [
  {
    icon: <Users className="size-8 text-color-1" />,
    value: 400,
    label: "In-person innovators",
    suffix: "+",
  },
  {
    icon: <Globe className="size-8 text-color-1" />,
    value: 100,
    label: "Exhibitors",
    suffix: "+",
  },
  {
    icon: <Shield className="size-8 text-color-1" />,
    value: 25,
    label: "Security experts",
    suffix: "+",
  },
  {
    icon: <Brain className="size-8 text-color-1" />,
    value: 40,
    label: "AI pioneers",
    suffix: "+",
  },
];

const Metrics = ({ className }) => {
  return (
    <div className={className}>
      <h5 className="tagline mb-10 text-center text-n-1/80">
        The Ultimate AI & Cybersecurity Summit Metrics
      </h5>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="relative flex flex-col items-center p-6 rounded-xl bg-n-9/40 backdrop-blur-sm border border-n-1/10 hover:border-color-1/40 transition-all group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-color-1/5 to-n-1/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="z-10 mb-3">{metric.icon}</div>
            <div className="text-3xl font-bold text-gradient mb-2 z-10">
              <CountUp
                enableScrollSpy
                end={metric.value}
                duration={2}
                suffix={metric.suffix}
              />
            </div>
            <div className="text-xs text-center text-n-1/70 z-10">
              {metric.label}
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-color-1 to-color-2 transform scale-x-0 group-hover:scale-x-100   duration-500 origin-left"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Metrics;
