import {
  Users,
  FlaskConical,
  BookOpen,
  ClipboardCheck,
  MessageSquare,
  Compass,
  Youtube,
  GraduationCap,
  Award,
  MessagesSquare,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

export interface CategoryMeta {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  /** Where the card links. Default directory filter; special pages for a few. */
  href: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "mentorship-networking",
    name: "Mentorship & Networking",
    description:
      "Mentorship programs and professional networking opportunities.",
    icon: Users,
    href: "/resources?category=Mentorship+%26+Networking",
  },
  {
    slug: "research-opportunities",
    name: "Research Opportunities",
    description:
      "Research programs, summer research, and other research experiences.",
    icon: FlaskConical,
    href: "/resources?category=Research+Opportunities",
  },
  {
    slug: "education",
    name: "Education",
    description:
      "Neurosurgical anatomy, operative videos, lectures, and educational platforms.",
    icon: BookOpen,
    href: "/resources?category=Education",
  },
  {
    slug: "application-match-guidance",
    name: "Application & Match Guidance",
    description:
      "Residency application advice, match guidance, and preparation resources.",
    icon: ClipboardCheck,
    href: "/resources?category=Application+%26+Match+Guidance",
  },
  {
    slug: "community",
    name: "Community",
    description:
      "Student interest groups, organizations, and online communities.",
    icon: MessageSquare,
    href: "/resources?category=Community",
  },
  {
    slug: "without-a-home-program",
    name: "Without a Home Program",
    description:
      "Resources especially useful for students without a home neurosurgery program.",
    icon: Compass,
    href: "/no-home-program",
  },
  {
    slug: "youtube",
    name: "YouTube",
    description: "Educational channels, lectures, and videos.",
    icon: Youtube,
    href: "/resources?category=YouTube",
  },
  {
    slug: "research-fellowships",
    name: "Research fellow position",
    description: "Research-year opportunities and research fellow positions.",
    icon: GraduationCap,
    href: "/research-fellowships",
  },
  {
    slug: "other-scholarships",
    name: "Other Scholarships",
    description:
      "Travel grants, rotation scholarships, and other funding for students.",
    icon: Award,
    href: "/resources?category=Other+Scholarships",
  },
  {
    slug: "conferences",
    name: "Conferences",
    description:
      "Meetings where medical students can present research posters and oral presentations.",
    icon: CalendarDays,
    href: "/conferences",
  },
  {
    slug: "advice",
    name: "Advice",
    description:
      "Guidance from students, residents, and a program director on the path to neurosurgery.",
    icon: MessagesSquare,
    href: "/advice",
  },
];

/** Canonical category names used to populate directory filters. */
export const DIRECTORY_CATEGORIES = [
  "Mentorship & Networking",
  "Research Opportunities",
  "Research fellow position",
  "Education",
  "Application & Match Guidance",
  "Community",
  "Without a Home Program",
  "YouTube",
  "Other Scholarships",
];
