import { Award, Trophy } from "lucide-react";
import { grid } from "../../assets";
import Button from "../Button";

export default function BharatBusinessTechAwards() {
  return (
    <div className="container relative z-2">
      <div className="max-w-4xl mx-auto relative">
        <div className="relative w-full p-10 md:p-16 bg-n-8 rounded-[1.8rem] overflow-hidden">
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-15">
            <img
              src={grid}
              className="w-full h-full object-cover object-top"
              width={550}
              height={550}
              alt="Grid Background"
              loading="lazy"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-n-1/10 bg-n-8/80 px-4 py-2 text-caption uppercase tracking-[0.25em] text-color-1">
              <Trophy className="w-4 h-4" />
              Partnership Announcement
            </span>

            {/* Heading */}
            <div className="max-w-[50rem] mx-auto mb-8 text-center">
              <h2 className="h2 mb-4">
                🌟 Announcing Bharat Business Tech Awards 2026{" "}
                <span className="text-color-1">
                  – in Collaboration with AI CyberCon
                </span>
              </h2>
              <p className="body-2 mt-4 text-n-4">
                Bharat Business Tech Awards — a prestigious recognition platform
                by Bharat Business Awards — is partnering with AI CyberCon 2026
                to celebrate excellence in Technology, Artificial Intelligence,
                and Digital Innovation. This special edition honors the tech
                leaders, startups, and innovators shaping India's AI and digital
                transformation landscape.
              </p>
            </div>

            {/* Recognition Text */}
            <div className="w-full max-w-2xl">
              <div className="flex items-start gap-3 p-4 bg-n-9/50 rounded-xl border border-n-1/10">
                <Award className="w-6 h-6 text-color-1 flex-shrink-0 mt-0.5" />
                <p className="body-1 text-n-2">
                  🏆 Recognizing India's Top Tech Entrepreneurs, AI Startups,
                  and Innovators.
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl justify-center items-center mt-4">
              <Button
                href="/contact"
                white
                className="w-full sm:w-auto min-w-[200px]"
              >
                🏅 Nominate Yourself / Your Company
              </Button>
              <Button href="/awards" className="w-full sm:w-auto min-w-[200px]">
                🤝 Know More About the Awards
              </Button>
            </div>
          </div>

          {/* Decorative Gradients */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 blur-3xl rounded-full bg-gradient-radial from-color-2/30 via-color-1/20 to-transparent opacity-60"></div>
          <div className="absolute -top-10 -left-10 w-40 h-40 blur-3xl rounded-full bg-color-1/15 opacity-40"></div>
        </div>
      </div>
    </div>
  );
}
