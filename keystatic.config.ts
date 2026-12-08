import { collection, config, fields, singleton } from "@keystatic/core";

/**
 * Keystatic is the single source of truth for every piece of portfolio copy.
 * Edit content at /keystatic while `npm run dev` is running.
 *
 * Local dev always edits the filesystem directly. A production deploy edits
 * through Keystatic Cloud so /keystatic stays usable on a read-only host; set
 * NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT to the project from keystatic.cloud.
 */
const cloudProject =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT
    : undefined;

export default config({
  storage: cloudProject ? { kind: "cloud" } : { kind: "local" },
  ...(cloudProject ? { cloud: { project: cloudProject } } : {}),
  ui: {
    brand: { name: "Soren Vale — Portfolio" },
  },
  singletons: {
    personalInfo: singleton({
      label: "Personal info",
      path: "content/personal-info/",
      format: { data: "json" },
      schema: {
        name: fields.text({
          label: "Name",
          validation: { isRequired: true },
        }),
        role: fields.text({
          label: "Role",
          description: "Shown in the hero eyebrow and browser tab.",
          validation: { isRequired: true },
        }),
        headline: fields.text({
          label: "Headline",
          description: "One bold, human sentence. Used as the meta description.",
          multiline: true,
          validation: { isRequired: true },
        }),
        bio: fields.text({
          label: "Bio",
          description: "The longer story, shown in the About bento tile.",
          multiline: true,
          validation: { isRequired: true },
        }),
        location: fields.text({
          label: "Location",
          validation: { isRequired: true },
        }),
        email: fields.text({
          label: "Email",
          validation: { isRequired: true },
        }),
        availability: fields.text({
          label: "Availability",
          description: "Keep this short — e.g. “Available for select projects”.",
          validation: { isRequired: true },
        }),
        socials: fields.array(
          fields.object({
            platform: fields.select({
              label: "Platform",
              options: [
                { label: "GitHub", value: "github" },
                { label: "LinkedIn", value: "linkedin" },
                { label: "X / Twitter", value: "x" },
                { label: "Dribbble", value: "dribbble" },
                { label: "Instagram", value: "instagram" },
              ],
              defaultValue: "github",
            }),
            label: fields.text({
              label: "Label",
              validation: { isRequired: true },
            }),
            url: fields.url({
              label: "URL",
              validation: { isRequired: true },
            }),
          }),
          {
            label: "Social links",
            itemLabel: (props) =>
              props.fields.label.value || props.fields.platform.value,
          },
        ),
        skills: fields.array(
          fields.text({ label: "Skill", validation: { isRequired: true } }),
          {
            label: "Skills",
            itemLabel: (props) => props.value,
          },
        ),
        resume: fields.array(
          fields.object({
            kind: fields.select({
              label: "Type",
              options: [
                { label: "Experience", value: "experience" },
                { label: "Education", value: "education" },
              ],
              defaultValue: "experience",
            }),
            title: fields.text({
              label: "Title",
              description: "The role or qualification.",
              validation: { isRequired: true },
            }),
            organization: fields.text({
              label: "Organization",
              description: "Company, school or institution.",
              validation: { isRequired: true },
            }),
            period: fields.text({
              label: "Period",
              description: "For example: 2023 — Present.",
              validation: { isRequired: true },
            }),
            description: fields.text({
              label: "Description",
              multiline: true,
            }),
          }),
          {
            label: "Resume entries",
            description:
              "Shown in the resume section, grouped by experience and education.",
            itemLabel: (props) =>
              props.fields.title.value || props.fields.organization.value,
          },
        ),
        resumeFile: fields.file({
          label: "Resume PDF",
          description: "Optional download shown in the resume section.",
          directory: "public/resume",
          publicPath: "/resume",
        }),
      },
    }),
  },
  collections: {
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      format: { data: "json" },
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: "Description",
          description: "One sharp sentence. The card should sell the idea.",
          multiline: true,
          validation: { isRequired: true },
        }),
        techStack: fields.array(
          fields.text({ label: "Technology", validation: { isRequired: true } }),
          {
            label: "Tech stack",
            itemLabel: (props) => props.value,
          },
        ),
        thumbnail: fields.image({
          label: "Thumbnail",
          description: "Landscape image, at least 1600 × 1000px.",
          directory: "public/images/projects",
          publicPath: "/images/projects",
          validation: { isRequired: true },
        }),
        liveUrl: fields.url({
          label: "Live URL",
        }),
        githubUrl: fields.url({
          label: "GitHub URL",
        }),
        year: fields.text({
          label: "Year",
          validation: { isRequired: true },
        }),
        order: fields.integer({
          label: "Sort order",
          description: "Lowest number appears first in the carousel.",
          defaultValue: 1,
        }),
        featured: fields.checkbox({
          label: "Featured project",
          defaultValue: false,
        }),
      },
    }),
  },
});
