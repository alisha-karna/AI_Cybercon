import {
  ArrowRight,
  CalendarCheck,
  MessageSquare,
  Sparkles,
  Users,
} from "lucide-react";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "../Components/Button";
import Section from "../Components/Section";
import SEO from "../Components/common/SEO";
import { gradient } from "../assets";

const joinTypeMessages = {
  attendee: {
    title: "You're confirmed as an attendee",
    description:
      "Expect immersive keynotes, hands-on demos, and networking lounges curated to fast-track your cybersecurity and AI roadmap.",
  },
  exhibitor: {
    title: "Exhibitor experience activated",
    description:
      "Our partnerships team will coordinate booth logistics and brand placements so you can focus on showcasing your innovation.",
  },
  speaker: {
    title: "Speaker spotlight secured",
    description:
      "You'll receive the final show-flow, AV specs, and backstage access details so your session commands the stage.",
  },
};

const nextSteps = [
  {
    title: "Watch for your confirmation email",
    description:
      "We send session preferences, travel tips, and direct contacts within 24 hours.",
    icon: MessageSquare,
    accent: "text-color-1",
  },
  {
    title: "Add the summit to your calendar",
    description: "Lock January 10, 2026 · 9:30 AM – 6:00 PM IST at T-Hub.",
    icon: CalendarCheck,
    accent: "text-color-2",
  },
  {
    title: "Prepare your goals",
    description:
      "Define the partnerships, technologies, or speaking slots you want most.",
    icon: Sparkles,
    accent: "text-color-3",
  },
];

const resourceLinks = [
  { label: "Explore the full agenda", href: "/agenda" },
  { label: "Meet the speaker lineup", href: "/speakers" },
  { label: "Plan travel & stay", href: "/contact" },
];

export default function ThankYou() {
  const { state } = useLocation();
  const attendeeName = state?.name?.split(" ")[0]?.trim() || "Innovator";
  const joinTypeRaw =
    typeof state?.joinType === "string"
      ? state.joinType.toLowerCase()
      : "attendee";
  const joinType = joinTypeMessages[joinTypeRaw] ? joinTypeRaw : "attendee";
  const joinDetails = joinTypeMessages[joinType];
  const jobTitle = state?.jobTitle || "Leader";
  const companyName = state?.companyName || "Your Organization";

  return (
    <>
      <SEO
        title="Thank You | AI Cybercon Summit"
        description="You're all set for AI Cybercon Summit 2026. Check your inbox for confirmation and explore next steps for the conference."
        url="/thank-you"
        canonical="/thank-you"
      />

      <Section className="pt-40 pb-32 overflow-hidden" crosses>
        <div className="container relative">
          <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-color-1/10 text-color-1 text-sm font-medium">
              <Users className="w-4 h-4" />
              Registration received
            </span>
            <h1 className="h2 mt-6 mb-4">Thank you, {attendeeName}! 🎉</h1>
            <p className="text-lg text-n-2">
              {joinDetails.title}. {joinDetails.description}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[2fr,1fr] relative z-10">
            <div className="space-y-8">
              <div className="relative p-0.5 rounded-3xl bg-conic-gradient">
                <div className="bg-n-8 rounded-[1.5rem] p-8 md:p-12 h-full">
                  <div className="mb-8">
                    <h3 className="h4 mb-3">What's next</h3>
                    <p className="text-n-3">
                      We’re aligning the summit experience to your goals. Here’s
                      how to get the most out of AI Cybercon Summit 2026.
                    </p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    {nextSteps.map(
                      ({ title, description, icon: Icon, accent }) => (
                        <div
                          key={title}
                          className="rounded-2xl border border-n-6 p-6 bg-n-7/70 hover:border-color-1/40 transition-colors"
                        >
                          <div className="w-12 h-12 rounded-full bg-n-8 flex items-center justify-center mb-4">
                            <Icon className={`w-6 h-6 ${accent}`} />
                          </div>
                          <h4 className="text-xl font-semibold mb-2">
                            {title}
                          </h4>
                          <p className="text-n-3 text-sm leading-relaxed">
                            {description}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {resourceLinks.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="group rounded-2xl border border-n-6 bg-n-7/70 p-6 flex flex-col gap-3 hover:border-color-1/40 transition-all"
                  >
                    <p className="text-sm uppercase tracking-[0.2em] text-n-3">
                      Resource
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">
                        {item.label}
                      </span>
                      <ArrowRight className="w-5 h-5 text-color-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-n-6 bg-n-8 p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-n-3 mb-4">
                  Your profile
                </p>
                <h4 className="text-2xl font-semibold mb-2">{jobTitle}</h4>
                <p className="text-lg text-n-3 mb-6">{companyName}</p>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-n-7">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-n-3 mb-1">
                      Participation mode
                    </p>
                    <p className="text-lg font-semibold">
                      {joinType.charAt(0).toUpperCase() + joinType.slice(1)}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-color-1/10 text-color-1 text-sm font-medium">
                    Locked in
                  </span>
                </div>
              </div>

              <div className="rounded-3xl border border-color-1/40 bg-gradient-to-br from-n-8 to-n-7 p-8 space-y-6">
                <p className="text-n-2">
                  Need help tailoring your summit experience or upgrading your
                  pass? Our concierge team is on standby.
                </p>
                <div className="space-y-3">
                  <Button href="/" className="w-full justify-center">
                    Back to Home
                  </Button>
                  <Button
                    href="/contact"
                    className="w-full justify-center"
                    white
                  >
                    Talk to our team
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 -right-20 w-[52rem] opacity-30 pointer-events-none">
            <img
              src={gradient}
              alt="Gradient"
              className="w-full"
              loading="lazy"
              width={832}
              height={832}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
