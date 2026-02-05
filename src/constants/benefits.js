import {
  Globe,
  GraduationCap,
  Lightbulb,
  MonitorSmartphone,
  Shield,
  Users,
} from "lucide-react";

const benefits = [
  {
    id: "0",
    title: "Outsmart Cybercriminals",
    text: "Master AI tools to crush threats like phishing scams and deepfake fraud.",
    backgroundUrl: "/benefits/card-1.svg",
    icon: Shield,
    iconBg: "bg-blue-500",
    imageUrl: "/benefits/image-2.avif",
  },
  {
    id: "1",
    title: "Connect with Legends",
    text: "Mingle with cybersecurity chiefs, AI pioneers, and fraud fighters from around the globe.",
    backgroundUrl: "/benefits/card-2.svg",
    iconBg: "bg-yellow-600",
    icon: Users,
    imageUrl: "/benefits/image-2.avif",
    light: true,
  },
  {
    id: "2",
    title: "Hands-On Power",
    text: "Jump into workshops and real-world case studies that unlock AI's potential to protect.",
    backgroundUrl: "/benefits/card-3.svg",
    iconBg: "bg-purple-500",
    icon: Lightbulb,
    imageUrl: "/benefits/image-2.avif",
  },
  {
    id: "3",
    title: "Shape the Future",
    text: "Influence India's digital security and global AI standards.",
    backgroundUrl: "/benefits/card-4.svg",
    iconBg: "bg-green-500",
    icon: Globe,
    imageUrl: "/benefits/image-2.avif",
    light: true,
  },
  {
    id: "4",
    title: "In-Person or Virtual",
    text: "Experience the energy at T-HUB or join the global stream—same thrill, your choice.",
    backgroundUrl: "/benefits/card-5.svg",
    iconBg: "bg-orange-500",
    icon: MonitorSmartphone,
    imageUrl: "/benefits/image-2.avif",
  },
  {
    id: "5",
    title: "Make Your Mark",
    text: "Turn your ideas into influence—get recognized for shaping the future of digital defense.",
    backgroundUrl: "/benefits/card-6.svg",
    icon: GraduationCap,
    iconBg: "bg-cyan-500",
    imageUrl: "/benefits/image-2.avif",
  },
];

export default benefits;
