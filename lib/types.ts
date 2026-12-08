export type SocialPlatform =
  | "github"
  | "linkedin"
  | "x"
  | "dribbble"
  | "instagram";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string;
};

export type ResumeKind = "experience" | "education";

export type ResumeItem = {
  kind: ResumeKind;
  title: string;
  organization: string;
  period: string;
  description: string | null;
};

export type PersonalInfo = {
  name: string;
  role: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  availability: string;
  socials: SocialLink[];
  skills: string[];
  resume: ResumeItem[];
  resumeFile: string | null;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  thumbnail: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  year: string;
  order: number;
  featured: boolean;
};
