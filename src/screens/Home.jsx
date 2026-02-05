import { lazy, Suspense } from "react";
import Benefits from "../Components/Benefits";
import Collaboration from "../Components/Collaboration";
import SEO from "../Components/common/SEO";
import FeaturedGallery from "../Components/home/FeaturedGallery";
import Hero from "../Components/home/Hero";
import Speakers from "../Components/home/Speakers";

// Lazy load components with many icons
const Services = lazy(() => import("../Components/Services"));
const Roadmap = lazy(() => import("../Components/Roadmap"));
const Sponsorship = lazy(() => import("../Components/home/Sponsorship"));
const Attendees = lazy(() => import("../Components/home/Attendees"));

export default function Home() {
  // Event structured data for homepage
  const eventStructuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "AI Cybercon Summit 2026",
    startDate: "2026-01-10T09:30+05:30",
    endDate: "2026-01-10T18:00+05:30",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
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
    image: "https://aicybercon.thinkinevents.org/logo-text.avif",
    description:
      "Join AI Cybercon Summit 2026, the premier convergence of cybersecurity and AI innovation. Discover cutting-edge solutions to combat digital threats and shape the future of security.",
    offers: {
      "@type": "Offer",
      url: "https://aicybercon.thinkinevents.org/book-now",
      price: "5500",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      validFrom: "2025-01-01T00:00:00+05:30",
    },
    organizer: {
      "@type": "Organization",
      name: "ThinkinEvents",
      url: "https://thinkinevents.org",
    },
    performer: {
      "@type": "PerformingGroup",
      name: "AI and Cybersecurity Experts",
    },
  };

  return (
    <>
      <SEO
        title="AI Cybercon Summit 2026" // Shorter primary title
        description="Join AI Cybercon Summit 2026 on April 11 in Bangalore. Discover cutting-edge AI cybersecurity solutions with industry experts." // Under 160 chars
        keywords="AI summit, cybersecurity conference, AI security, India tech conference, AI fraud prevention, cybersecurity experts, T-HUB event, tech summit 2026"
        url="/"
        structuredData={eventStructuredData}
        canonical="/"
      />
      <div className="overflow-hidden">
        <Hero />
        <Benefits />
        <Collaboration />
        <Suspense fallback={<div className="min-h-[400px]"></div>}>
          <Services />
          <Attendees />
          <Speakers />
          <FeaturedGallery />
          <Sponsorship />
          <Roadmap />
        </Suspense>
      </div>
    </>
  );
}
