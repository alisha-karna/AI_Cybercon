import {
  AlertOctagon,
  Award,
  Bot,
  Coffee,
  Database,
  Eye,
  FileWarning,
  Fingerprint,
  Layers,
  Loader2,
  Mic,
  Rocket,
  Shield,
  ShieldAlert,
  UserCog,
  Utensils,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { gradient, grid } from "../assets";
import Button from "../Components/Button";
import SEO from "../Components/common/SEO";
import Heading from "../Components/Heading";
import Section from "../Components/Section";
import Input from "../Components/ui/Input";
import Label from "../Components/ui/Label";

const SHEET_API_URL =
  "https://script.google.com/macros/s/AKfycbxnnLuwV4bmNGjQU-qzCZnSK0ZGF4ia5cW84ykC533pMdDlnUVSdcq5-aobmaP3LCWh/exec"; // Replace with your actual endpoint
const AgendaItem = ({
  time,
  title,
  isLast,
  description,
  icon: Icon,
  color,
}) => (
  <div className="relative">
    <div className="flex items-start gap-6">
      <div className={`flex-shrink-0 w-24 font-code font-bold text-${color}`}>
        {time}
      </div>

      <div className={`relative flex-grow ${isLast ? "" : "pb-16"}`}>
        <div className="absolute left-0 top-0 w-px h-full bg-n-6 -ml-3"></div>

        <div
          className={`absolute -left-5 top-0 w-10 h-10 rounded-full bg-n-7 border border-n-1/10 flex items-center justify-center text-${color}`}
        >
          <Icon size={20} />
        </div>

        <div className="bg-n-8 border border-n-6 rounded-2xl p-6 mt-4 hover:border-n-5/50 transition-colors group">
          <h4
            className={`text-xl font-medium mb-3 text-${color} group-hover:text-${color}`}
          >
            {title}
          </h4>
          <ul className="space-y-2">
            {description.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div
                  className={`w-1.5 h-1.5 mt-2 rounded-full ${
                    color === "color-1"
                      ? "bg-color-1"
                      : color === "color-2"
                      ? "bg-color-2"
                      : color === "color-3"
                      ? "bg-color-3"
                      : "bg-color-4"
                  }`}
                ></div>
                <p className="text-n-3 text-sm">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default function Agenda() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit: hookFormSubmit,
    formState: { errors },
  } = useForm();

  // Update the handleSubmit function to work with react-hook-form
  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      const response = await fetch(SHEET_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      toast.success(
        "Thank you for your interest. Your interest has been recorded."
      );
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const agendaItems = [
    {
      time: "09:00 – 09:30",
      title: "Registration, Morning Coffee & Welcome Networking",
      icon: Coffee,
      color: "color-1",
      description: [
        "Delegate check-in & badge collection",
        "Morning coffee & refreshments",
        "AI-powered networking lounge",
      ],
    },
    {
      time: "09:30 – 09:50",
      title: "Opening Address: The AI–Cybersecurity Arms Race: 2026–2030",
      icon: Mic,
      color: "color-2",
      description: [
        "Why cyber threats are evolving faster than defences",
        "How AI is redefining enterprise security",
        "What leaders must prepare for next",
      ],
    },
    {
      time: "09:50 – 10:15",
      title: "Keynote: Autonomous AI Hackers vs Autonomous AI Defenders",
      icon: Shield,
      color: "color-3",
      description: [
        "Self-learning attack systems",
        "AI vs AI cyber warfare",
        "Machine-speed threat reality",
      ],
    },
    {
      time: "10:15 – 10:45",
      title: "Panel: AI Is Watching You: Privacy, Surveillance & Ethical Cybersecurity",
      icon: Eye,
      color: "color-4",
      description: [
        "Enterprise & government surveillance",
        "Compliance vs security",
        "Ethical limits of AI security",
      ],
    },
    {
      time: "10:45 – 11:10",
      title: "AI-Powered Cybercrime: Deepfakes, Voice Cloning & Identity Hijack",
      icon: Fingerprint,
      color: "color-1",
      description: [
        "Deepfake fraud cases",
        "Synthetic identity attacks",
        "GenAI-driven cybercrime economy",
      ],
    },
    {
      time: "11:10 – 11:40",
      title: "Panel: Securing AI Itself: Protecting Models, Data & Algorithms",
      icon: Database,
      color: "color-2",
      description: [
        "Model theft & prompt injection",
        "Data poisoning risks",
        "Trusting AI in critical systems",
      ],
    },
    {
      time: "11:40 – 12:05",
      title: "Case Study Session: How a Single AI Breach Can Collapse a $1B Company",
      icon: FileWarning,
      color: "color-3",
      description: [
        "Real breach walkthrough",
        "AI incident response",
        "Lessons for enterprises",
      ],
    },
    {
      time: "12:05 – 12:35",
      title: "Tech Talk / Solution Showcase: Inside the Modern AI-Security Stack",
      icon: Layers,
      color: "color-4",
      description: [
        "AI-native SOCs",
        "Detection → Response automation",
        "Enterprise-ready architecture",
      ],
    },
    {
      time: "01:00 – 02:00",
      title: "Networking Lunch",
      icon: Utensils,
      color: "color-1",
      description: ["CXO & Founder tables", "Sponsor-hosted discussions"],
    },
    {
      time: "02:00 – 02:25",
      title: "Zero Trust Is Dead. What Comes After?",
      icon: ShieldAlert,
      color: "color-2",
      description: [
        "Why Zero Trust is failing",
        "Adaptive AI trust models",
        "Autonomous security layers",
      ],
    },
    {
      time: "02:25 – 02:55",
      title: "Panel: AI for Cyber Defense: From SOC Analysts to Self-Healing Systems",
      icon: Bot,
      color: "color-3",
      description: [
        "AI replacing Tier-1 SOC",
        "Predictive breach prevention",
        "Self-healing security infra",
      ],
    },
    {
      time: "02:55 – 03:20",
      title: "Industry Keynote: The Dark Side of GenAI: Weaponization of Open Models",
      icon: AlertOctagon,
      color: "color-4",
      description: [
        "Open models as attack surface",
        "Jailbreaking & misuse",
        "Regulation debate",
      ],
    },
    {
      time: "03:20 – 03:45",
      title: "The CISO of 2030: Human, AI, or Hybrid?",
      icon: UserCog,
      color: "color-1",
      description: [
        "Evolution of CISO role",
        "Managing AI security teams",
        "Skills & org design",
      ],
    },
    {
      time: "03:45 – 04:30",
      title: "Founder / Startup Showcase: Next-Gen AI & Cyber Startups to Watch",
      icon: Rocket,
      color: "color-2",
      description: ["Live demos", "Innovation pitches", "Enterprise relevance"],
    },
    {
      time: "04:30 – 04:50",
      title: "Closing Power Session: If You Don’t Adopt AI in Cybersecurity, You’ll Be Defeated by It",
      icon: Zap,
      color: "color-3",
      description: [
        "Final industry call",
        "Enterprise roadmap",
        "What to do Monday morning",
      ],
    },
    {
      time: "04:50 – 05:00",
      title: "Official Closing & Thank You",
      icon: Award,
      color: "color-4",
      description: ["Speaker appreciation", "Sponsor acknowledgment"],
    },
    {
      time: "05:00 – 06:00",
      title: "Evening Coffee & Closing Networking",
      icon: Coffee,
      color: "color-1",
      description: [
        "High-value conversations",
        "Sponsor & speaker engagement",
        "Relationship building",
      ],
    },
  ];

  // Structured data for the event schedule
  const scheduleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "AI Cybercon Summit 2026",
    startDate: "2026-01-10T09:30+05:30",
    endDate: "2026-01-10T18:00+05:30",
    location: {
      "@type": "Place",
      name: "T-HUB, Hyderabad",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "India",
      },
    },
    description:
      "AI Cybercon Summit 2026 – Bangalore, India | April 11, 2026",
    offers: {
      "@type": "Offer",
      url: "https://aicybercon.thinkinevents.org/book-now",
      price: "5500",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    subEvent: agendaItems.map((item, index) => ({
      "@type": "Event",
      name: item.title,
      startDate: `2026-01-10T${item.time
        .replace(" AM", ":00+05:30")
        .replace(" PM", ":00+05:30")}`,
      description: item.description.join(". "),
    })),
  };

  return (
    <>
      <SEO
        title="Event Agenda & Schedule"
        description="Explore the AI Cybercon Summit 2026 agenda. From keynotes on AI-powered threat detection to panels on deepfakes and networking sessions, plan your day at T-HUB on January 10."
        keywords="cybersecurity agenda, tech conference schedule, AI summit schedule, cybersecurity talks, tech event timetable, networking events, T-HUB conference"
        url="/agenda"
        structuredData={scheduleStructuredData}
        canonical="/agenda"
      />

      <Section className="overflow-hidden mt-24" id="agenda">
        <div className="container w-full mx-auto relative">
          <div className="relative z-1">
            <Heading
              tag="Event Schedule"
              title="AI CyberCon 2026 – Our Agenda"
              text="Bangalore, India | Saturday, April 11, 2026"
            />

            <div className="max-w-4xl mx-auto mb-20">
              {agendaItems.map((item, index) => (
                <AgendaItem
                  key={index}
                  {...item}
                  isLast={index === agendaItems.length - 1}
                />
              ))}
            </div>

            {/* Registration Form */}
            <div className="relative p-0.5 rounded-3xl bg-conic-gradient max-w-4xl mx-auto">
              <div className="relative p-8 md:p-12 bg-n-8 rounded-[1.4375rem] overflow-hidden">
                <div className="absolute top-0 left-0 max-w-full opacity-40">
                  <img
                    className="w-full"
                    src={grid}
                    width={550}
                    height={550}
                    alt="Grid"
                    loading="lazy"
                  />
                </div>

                <div className="relative z-1   ">
                  <h3 className="h4 mb-6 text-center">Reserve Your Spot</h3>
                  <p className="text-n-3 text-center mb-8">
                    Complete this form to secure your place at AI CyberCon 2026
                  </p>

                  <form onSubmit={hookFormSubmit(onSubmit)}>
                    <div className="grid gap-4 md:grid-cols-2 mb-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          {...register("name", { required: true })}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <p className="text-red-500">This field is required</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="jobTitle">Job Title</Label>
                        <Input
                          id="jobTitle"
                          {...register("jobTitle")}
                          placeholder="Security Architect"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          type="email"
                          id="email"
                          {...register("email", { required: true })}
                          placeholder="john@company.com"
                        />
                        {errors.email && (
                          <p className="text-red-500">This field is required</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          type="tel"
                          id="phone"
                          {...register("phone", { required: true })}
                          placeholder="+91 9876543210"
                        />
                        {errors.phone && (
                          <p className="text-red-500">This field is required</p>
                        )}
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="company">Company</Label>
                        <Input
                          id="company"
                          {...register("company")}
                          placeholder="Your Organization"
                        />
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <Button
                        type="submit"
                        className="group"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <Loader2 className="animate-spin mr-2" />
                        ) : (
                          "Reserve My Spot"
                        )}
                      </Button>
                    </div>
                  </form>
                </div>

                <div className="absolute -bottom-4 -left-4 w-64 h-64 blur-[6rem] rounded-full bg-color-1/30 pointer-events-none"></div>
                <div className="absolute -top-4 -right-4 w-64 h-64 blur-[6rem] rounded-full bg-color-2/20 pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Background gradient */}
          <div className="absolute top-0 -right-[10rem] w-[56.625rem] h-[56.625rem] opacity-30 mix-blend-color-dodge pointer-events-none">
            <img
              className="absolute top-1/2 left-1/2 w-[79.5625rem] max-w-[79.5625rem] h-[88.5625rem] -translate-x-1/2 -translate-y-1/2"
              src={gradient}
              width={1417}
              height={1417}
              alt="Gradient"
              loading="lazy"
            />
            <img
              className="absolute top-1/2 right-1/2 w-[79.5625rem] max-w-[79.5625rem] h-[88.5625rem]  "
              src={gradient}
              width={1417}
              height={1417}
              alt="Gradient"
              loading="lazy"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
