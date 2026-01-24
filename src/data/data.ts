import {
  Users,
  Dumbbell,
  Star,
  CalendarCheck,
  Award,
  Building2,
  Timer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Types
export interface Stat {
  number: string;
  label: string;
  icon: LucideIcon;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

// Stats data for Hero Section
export const stats: Stat[] = [
  { number: "500+", label: "Sessions", icon: CalendarCheck },
  { number: "4.9", label: "Rating", icon: Star },
  { number: "50+", label: "Members", icon: Users },
];

// Features data
export const features: Feature[] = [
  {
    icon: Users,
    title: "Private Sessions",
    description:
      "One-on-one sessions with certified trainers tailored to your goals.",
  },
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    description:
      "World-class Balanced Body Reformer machines for optimal results.",
  },
  {
    icon: Award,
    title: "Expert Trainers",
    description:
      "Internationally certified instructors with years of experience.",
  },
];

// How it works steps
export const steps: Step[] = [
  {
    number: "1",
    title: "Choose Studio & Date",
    description: "Select your preferred studio and pick a convenient date.",
    icon: Building2,
  },
  {
    number: "2",
    title: "Select Time Slot",
    description: "Choose from available time slots that fit your schedule.",
    icon: Timer,
  },
  {
    number: "3",
    title: "Confirm Booking",
    description: "Fill in your details and confirm your reservation.",
    icon: CalendarCheck,
  },
];
