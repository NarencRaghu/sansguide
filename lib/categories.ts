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
      "Mentorship programs and events where you can meet residents and faculty.",
    icon: Users,
    href: "/resources?category=Mentorship+%26+Networking",
  },
  {
    slug: "research-opportunities",
    name: "Research Opportunities",
    description:
      "Summer programs and other mentored research for medical students.",
    icon: FlaskConical,
    href: "/resources?category=Research+Opportunities",
  },
  {
    slug: "education",
    name: "Education",
    description:
      "Anatomy tools, surgical videos, webinars, podcasts, and apps for learning neurosurgery.",
    icon: BookOpen,
    href: "/resources?category=Education",
  },
  {
    slug: "application-match-guidance",
    name: "Application & Match Guidance",
    description:
      "Match data, program directories, and advice on applications and interviews.",
    icon: ClipboardCheck,
    href: "/resources?category=Application+%26+Match+Guidance",
  },
  {
    slug: "community",
    name: "Community",
    description:
      "Student interest groups, organizations, and online groups you can join.",
    icon: MessageSquare,
    href: "/resources?category=Community",
  },
  {
    slug: "without-a-home-program",
    name: "Without a Home Program",
    description:
      "Resources especially helpful if your school has no neurosurgery residency program.",
    icon: Compass,
    href: "/no-home-program",
  },
  {
    slug: "youtube",
    name: "YouTube",
    description: "Videos on sub-internships, interviews, research, and matching into neurosurgery.",
    icon: Youtube,
    href: "/resources?category=YouTube",
  },
  {
    slug: "research-fellowships",
    name: "Research Fellow Positions",
    description: "Full-time research positions, often for students taking a research year.",
    icon: GraduationCap,
    href: "/research-fellowships",
  },
  {
    slug: "other-scholarships",
    name: "Scholarships & Rotation Funding",
    description:
      "Scholarships and funding, mostly for visiting neurosurgery rotations.",
    icon: Award,
    href: "/resources?category=Scholarships+%26+Rotation+Funding",
  },
  {
    slug: "conferences",
    name: "Conferences",
    description:
      "Meetings where medical students can present posters and give talks.",
    icon: CalendarDays,
    href: "/conferences",
  },
  {
    slug: "advice",
    name: "Advice",
    description:
      "Personal advice from students, residents, and a program director.",
    icon: MessagesSquare,
    href: "/advice",
  },
];

/** Canonical category names used to populate directory filters. */
export const DIRECTORY_CATEGORIES = [
  "Mentorship & Networking",
  "Research Opportunities",
  "Research Fellow Positions",
  "Education",
  "Application & Match Guidance",
  "Community",
  "Without a Home Program",
  "YouTube",
  "Scholarships & Rotation Funding",
];
