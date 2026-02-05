import { Clock, Mail, MapPin, Phone, Send, Shield } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Button from "../Components/Button";
import Heading from "../Components/Heading";
import Section from "../Components/Section";
import SEO from "../Components/common/SEO";
import Input from "../Components/ui/Input";
import { gradient, grid } from "../assets";
import { WhatsappIcon } from "../assets/icons";
import { socials } from "../constants";

const SHEET_API_URL =
  "https://script.google.com/macros/s/AKfycbwmv0-AfrLhvmzz4x_MOu7cQnP0qYW_Kki7YUgRYGgb7IGXiLCjoSPXRi6rMbqO8Rgw0g/exec";

export default function Contact() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: "",
  });

  // Remove the handleChange function

  // Update handleSubmit to work with react-hook-form
  const onSubmit = async (data) => {
    try {
      // Use the same Google Sheets submission approach as Agenda
      const response = await fetch(SHEET_API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Use Sonner toast
      toast.success("Thank you! Your form has been submitted successfully.");
      reset(); // Clear the form

      setFormStatus({
        submitted: false,
        success: true,
        message: "",
      });

      navigate("/thank-you", {
        state: {
          name: data.name,
          jobTitle: data.jobTitle,
          companyName: data.companyName,
          joinType: data.joinType,
        },
      });
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again.");

      setFormStatus({
        submitted: true,
        success: false,
        message: "There was an error sending your message. Please try again.",
      });
    }
  };

  const contactInfo = [
    {
      icon: <WhatsappIcon className="text-color-6 size-5" />,
      bgClass: "bg-color-6/10",
      label: "Whatsapp Us",
      content: "+91 98759 80752",
      href: "https://api.whatsapp.com/send?phone=9875980752",
      hoverClass: "hover:text-color-1",
    },
    {
      icon: <Mail className="text-color-1" />,
      bgClass: "bg-color-1/10",
      label: "Email Us",
      content: "Info@thinkinevents.org",
      href: "mailto:Info@thinkinevents.org",
      hoverClass: "hover:text-color-1",
    },
    {
      icon: <Phone className="text-color-2" />,
      bgClass: "bg-color-2/10",
      label: "Call Us",
      content: "+91 9875 980 752",
      href: "tel:+919875980752",
      hoverClass: "hover:text-color-2",
    },
    {
      icon: <MapPin className="text-color-3" />,
      bgClass: "bg-color-3/10",
      label: "Venue Location",
      content: "T-HUB, Hyderabad",
      subtitle: "India",
    },
    {
      icon: <Clock className="text-color-4" />,
      bgClass: "bg-color-4/10",
      label: "Event Date & Time",
      content: "January 10, 2026",
      subtitle: "9:30 AM - 6:00 PM IST",
    },
  ];

  const contactStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AI Cybercon Summit",
    url: "https://aicybercon.thinkinevents.org",
    logo: "https://aicybercon.thinkinevents.org/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-XXXXXXXXXX",
      contactType: "customer service",
      email: "contact@aicybercon.thinkinevents.org",
      availableLanguage: "English",
    },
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
    event: {
      "@type": "Event",
      name: "AI Cybercon Summit 2026",
      startDate: "2026-01-10T09:30+05:30",
      endDate: "2026-01-10T18:00+05:30",
    },
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with the AI Cybercon Summit 2026 team. Whether you're interested in sponsorship, speaking opportunities, or attending the event, we're here to help."
        keywords="contact AI summit, cybersecurity event inquiry, tech conference contact, event sponsorship, T-HUB event information, speaker application, event location, conference details"
        url="/contact"
        structuredData={contactStructuredData}
        canonical="/contact"
      />
      <Section className="pt-40 overflow-hidden" crosses>
        <div className="container relative">
          <Heading
            tag="Get In Touch"
            title="Contact Us"
            text="Have questions about AI Cybercon Summit? We're here to help you connect with the future of cybersecurity."
          />

          <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto relative z-10">
            {/* Contact Form */}
            <div className="relative p-0.5 rounded-3xl bg-conic-gradient">
              <div className="relative p-8 md:p-12 bg-n-8 rounded-[1.4375rem] overflow-hidden h-full">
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

                <div className="relative z-1 h-full">
                  <h3 className="h4 mb-6">Send Us A Message</h3>

                  {formStatus.submitted && !formStatus.success && (
                    <div className="p-6 rounded-xl mb-6 bg-red-500/10">
                      <div className="flex items-center mb-4">
                        <Shield className="mr-3 text-red-500" />
                        <h5 className="text-xl font-medium">Error</h5>
                      </div>
                      <p className="text-n-3">{formStatus.message}</p>
                    </div>
                  )}
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 h-full  "
                  >
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="block text-n-1 text-sm font-medium"
                      >
                        Name
                      </label>
                      <Input
                        id="name"
                        {...register("name", {
                          required: "Name is required",
                        })}
                        placeholder="Your full name"
                        className={errors.name ? "border-red-500" : ""}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="jobTitle"
                        className="block text-n-1 text-sm font-medium"
                      >
                        Job Title
                      </label>
                      <Input
                        id="jobTitle"
                        {...register("jobTitle", {
                          required: "Job title is required",
                        })}
                        placeholder="Your job title"
                        className={errors.jobTitle ? "border-red-500" : ""}
                      />
                      {errors.jobTitle && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.jobTitle.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="companyName"
                        className="block text-n-1 text-sm font-medium"
                      >
                        Company Name
                      </label>
                      <Input
                        id="companyName"
                        {...register("companyName", {
                          required: "Company name is required",
                        })}
                        placeholder="Your company name"
                        className={errors.companyName ? "border-red-500" : ""}
                      />
                      {errors.companyName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.companyName.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="block text-n-1 text-sm font-medium"
                      >
                        Email
                      </label>
                      <Input
                        type="email"
                        id="email"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
                        placeholder="your.email@example.com"
                        className={errors.email ? "border-red-500" : ""}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="block text-n-1 text-sm font-medium"
                      >
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        id="phone"
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: {
                            value:
                              /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
                            message: "Invalid phone number format",
                          },
                        })}
                        placeholder="+91 98765 43210"
                        className={errors.phone ? "border-red-500" : ""}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="joinType"
                        className="block text-n-1 text-sm font-medium"
                      >
                        How would you like to join the conference?
                      </label>
                      <select
                        id="joinType"
                        {...register("joinType", {
                          required: "Please select how you'd like to join",
                        })}
                        className={`w-full bg-n-7 border ${
                          errors.joinType ? "border-red-500" : "border-n-6"
                        } rounded-xl px-4 py-3 text-n-1 focus:outline-none focus:ring-2 focus:ring-color-1/50 focus:border-transparent transition-all`}
                      >
                        <option value="">Select an option</option>
                        <option value="attendee">Attendee</option>
                        <option value="exhibitor">Exhibitor</option>
                        <option value="speaker">Speaker</option>
                      </select>
                      {errors.joinType && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.joinType.message}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto">
                      <Button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 group"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span>Sending...</span>
                        ) : (
                          <>
                            <span>Send Message</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </div>

                <div className="absolute -bottom-4 -left-4 w-64 h-64 blur-[6rem] rounded-full bg-color-1/30 pointer-events-none"></div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-n-7 rounded-3xl p-8 border border-n-6 hover:border-n-5 transition-colors">
                <h4 className="text-2xl font-semibold mb-8">
                  Contact Information
                </h4>

                <div className="space-y-8">
                  {contactInfo.map((item, index) => (
                    <div className="flex items-start" key={index}>
                      <div
                        className={`w-12 h-12 rounded-full ${item.bgClass} flex items-center justify-center mr-5 flex-shrink-0`}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <h5 className="text-xs uppercase tracking-wide font-code font-medium mb-2 text-n-3">
                          {item.label}
                        </h5>
                        {item.href ? (
                          <a
                            href={item.href}
                            className={`text-lg font-medium transition-colors ${item.hoverClass}`}
                          >
                            {item.content}
                          </a>
                        ) : (
                          <>
                            <p className="text-lg font-medium">
                              {item.content}
                            </p>
                            {item.subtitle && (
                              <p className="text-n-3 mt-1">{item.subtitle}</p>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media & Sponsorship */}
              <div className="bg-n-7 rounded-3xl p-8 border border-n-6 hover:border-n-5 transition-colors">
                <h4 className="text-2xl font-semibold mb-8">Connect With Us</h4>

                <div className="flex flex-wrap gap-4 mb-10">
                  {socials.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-14 h-14 bg-n-8 rounded-full transition-all duration-300 hover:bg-n-6 hover:text-color-1 hover:scale-110 border border-n-6"
                    >
                      <item.icon className="w-6 h-6" />
                      <span className="sr-only">{item.title}</span>
                    </a>
                  ))}
                </div>

                <div className="p-8 rounded-xl bg-n-8 border border-n-6 hover:border-n-5 transition-colors">
                  <div className="flex items-center mb-5">
                    <h5 className="text-xl font-semibold">
                      For Sponsorship Inquiries
                    </h5>
                  </div>
                  <p className="text-n-3 mb-6 leading-relaxed">
                    Interested in showcasing your brand at AI Cybercon Summit?
                    Contact our sponsorship team directly.
                  </p>
                  <a
                    href="mailto:daman@thinkin-events.org"
                    className="inline-flex items-center text-color-2 font-medium hover:underline group"
                  >
                    daman@thinkin-events.org
                    <Send
                      size={18}
                      className="ml-3 group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map or Location Visual */}
          <div className="mt-20 p-0.5 rounded-3xl bg-n-6 max-w-6xl mx-auto">
            <div className="bg-n-8 rounded-[1.4375rem] overflow-hidden p-1">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.532104057981!2d78.3764408751545!3d17.434228133460994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93bd18410b0f%3A0x8d7e3fea891858ce!2sT-Hub!5e0!3m2!1sen!2sin!4v1763528769007!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="T-HUB Location"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                />
                <div className="absolute inset-0 pointer-events-none border border-color-1/30 rounded-2xl"></div>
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
          </div>
        </div>
      </Section>
    </>
  );
}
