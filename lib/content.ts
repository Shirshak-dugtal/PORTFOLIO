import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@/keystatic.config";
import type {
  PersonalInfo,
  Project,
  SocialLink,
  SocialPlatform,
} from "@/lib/types";

const reader = createReader(process.cwd(), keystaticConfig);

export async function getPersonalInfo(): Promise<PersonalInfo> {
  const info = await reader.singletons.personalInfo.read();

  if (!info) {
    throw new Error(
      "Personal info is missing. Add it at /keystatic, or check content/personal-info/index.json.",
    );
  }

  return {
    name: info.name,
    role: info.role,
    headline: info.headline,
    bio: info.bio,
    location: info.location,
    email: info.email,
    availability: info.availability,
    socials: info.socials.map((social) => ({
      platform: social.platform as SocialPlatform,
      label: social.label,
      url: social.url,
    })) satisfies SocialLink[],
    skills: [...info.skills],
    resume: info.resume.map((entry) => ({
      kind: entry.kind,
      title: entry.title,
      organization: entry.organization,
      period: entry.period,
      description: entry.description,
    })),
    resumeFile: info.resumeFile,
  };
}

export async function getProjects(): Promise<Project[]> {
  const entries = await reader.collections.projects.all();

  return entries
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      description: entry.description,
      techStack: [...entry.techStack],
      thumbnail: entry.thumbnail,
      liveUrl: entry.liveUrl,
      githubUrl: entry.githubUrl,
      year: entry.year,
      order: entry.order ?? 0,
      featured: entry.featured,
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getPortfolioContent() {
  const [personalInfo, projects] = await Promise.all([
    getPersonalInfo(),
    getProjects(),
  ]);

  return { personalInfo, projects };
}
