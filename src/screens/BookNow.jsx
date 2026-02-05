import { Shield, Users } from "lucide-react";
import React from "react";
import Button from "../Components/Button";
import Heading from "../Components/Heading";
import Section from "../Components/Section";
import SEO from "../Components/common/SEO";
import { gradient, grid } from "../assets";

export default function BookNow() {
  // Structured data for ticket offers
  const ticketStructuredData = {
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
    offers: [
      {
        "@type": "Offer",
        name: "Standard Pass",
        price: "5500",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://aicybercon.thinkinevents.org/book-now",
        validFrom: "2025-01-01T00:00:00+05:30",
      },
      {
        "@type": "Offer",
        name: "VIP Pass",
        price: "9999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://aicybercon.thinkinevents.org/book-now",
        validFrom: "2025-01-01T00:00:00+05:30",
      },
    ],
  };

  return (
    <>
      <SEO
        title="Book Tickets & Registration"
        description="Secure your spot at AI Cybercon Summit 2026. Choose between Standard (₹5,500) and VIP (₹9,999) passes for the premier AI and cybersecurity event at T-HUB on January 10."
        keywords="AI summit tickets, cybersecurity conference registration, tech event booking, T-HUB event tickets, cybersecurity summit pass, AI conference registration, VIP conference pass"
        url="/book-now"
        type="product"
        structuredData={ticketStructuredData}
        canonical="/book-now"
      />

      {/* Your existing BookNow component */}
      <Section className="mt-20 overflow-hidden">
        <div className="container relative">
          <Heading
            tag="Secure Your Spot"
            title="Book Your Tickets"
            text="Join us at AI Cybercon Summit 2026 for a day of cutting-edge insights, networking, and innovation"
          />

          <div className="grid gap-8 md:grid-cols-2 lg:gap-10 max-w-5xl mx-auto mb-16">
            {/* Standard Pass */}
            <div className="group relative p-0.5 rounded-3xl bg-gradient-to-b from-n-1/10 to-n-1/5">
              <div className="relative  h-full p-8 bg-n-8 rounded-[1.4375rem] overflow-hidden z-2">
                <div className="absolute top-0 left-0 max-w-full opacity-40">
                  <img
                    src={grid}
                    className="w-full"
                    width={550}
                    height={550}
                    alt="Grid"
                    loading="lazy"
                  />
                </div>

                <div className="relative  h-full flex flex-col z-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-color-1/20 flex-shrink-0 flex items-center justify-center">
                      <Users className="size-7 text-color-1" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <h4 className="h4 text-color-1">Delegate Pass</h4>
                      </div>
                      <p className="text-sm text-n-3 mt-1">
                        For Tech Teams, Managers, and Professionals
                      </p>
                    </div>
                  </div>

                  <div className="flex items-baseline mb-6">
                    <h3 className="h3 text-color-1 font-code">₹4,500</h3>
                    <span className="text-n-3 ml-2">/pass</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {[
                      "Access to All Keynotes, Panels & Expo",
                      "Workshop Access",
                      "Digital Certificate",
                      "Networking Access",
                      "Exclusive Media interview opportunity",
                      "Lunch + High Tea",
                    ].map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-1.5 h-1.5 mt-2 rounded-full bg-color-1 mr-3"></div>
                        <span className="text-n-1">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Button
                      target={"_blank"}
                      href="https://rzp.io/rzp/b1ZCNjk"
                      className="w-full"
                    >
                      Buy Standard Pass
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* VIP Pass */}
            <div className="group relative p-0.5 rounded-3xl bg-gradient-to-b from-color-2/40 to-color-2/40">
              <div className="relative h-full p-8 bg-n-8 rounded-[1.4375rem] overflow-hidden z-2">
                <div className="absolute top-0 left-0 max-w-full opacity-40">
                  <img
                    src={grid}
                    className="w-full"
                    width={550}
                    height={550}
                    alt="Grid"
                    loading="lazy"
                  />
                </div>

                <div className="relative h-full flex flex-col z-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-color-2/20 flex-shrink-0 flex items-center justify-center">
                      <Shield className="size-7 text-color-2" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <h4 className="h4 text-color-2">VIP Executive Pass</h4>
                      </div>
                      <p className="text-sm text-n-3 mt-1">
                        For CXOs, Founders, CISOs, VPs & Senior Leaders
                      </p>
                    </div>
                  </div>

                  <div className="flex items-baseline mb-8">
                    <h3 className="h3 text-color-2 font-code">₹9,999</h3>
                    <span className="text-n-3  ml-2">/pass</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {[
                      "Front-row VIP Seating",
                      "VIP Networking Lounge Access",
                      "Access to All Keynotes, Panels & Exhibits",
                      "Exclusive Workshop Entry",
                      "Networking with Speakers",
                      "Momento on stage",
                      "Article Publish on our Platform",
                      "Exclusive Media interview opportunity",
                      "Lunch + High Tea",
                    ].map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-1.5 h-1.5 mt-2 rounded-full bg-color-2 mr-3"></div>
                        <span className="text-n-1  ">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Button
                      target={"_blank"}
                      href="https://rzp.io/rzp/AhcVxMW"
                      className="w-full"
                    >
                      Buy VIP Pass
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Group Discounts */}
          <div className="bg-n-7 rounded-3xl p-8 max-w-5xl mx-auto mt-32">
            <div className="flex items-center gap-4 mb-6">
              <h4 className="h4"> Group / Corporate Discounts</h4>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-n-6 rounded-2xl p-6">
                <h5 className="font-medium text-lg mb-2">Buy 5, Get 1 Free</h5>
                <p className="text-n-3 text-sm">Standard or VIP</p>
              </div>

              <div className="bg-n-6 rounded-2xl p-6">
                <h5 className="font-medium text-lg mb-2">20% Off for 10+</h5>
                <p className="text-n-3 text-sm">From same company</p>
              </div>

              <div className="bg-n-6 rounded-2xl p-6">
                <h5 className="font-medium text-lg mb-2">Special Rates</h5>
                <p className="text-n-3 text-sm">
                  For community partners & associations
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <Button href="mailto:daman@thinkin-events.org">
                Contact for Group Booking
              </Button>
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
          </div>
        </div>
      </Section>
    </>
  );
}
