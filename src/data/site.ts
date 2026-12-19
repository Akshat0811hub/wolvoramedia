export const siteConfig = {
  name: "Wolvora Media",
  tagline: "Worth a replay.",
  description:
    "Independent digital marketing and technology studio. We make creator campaigns, websites and the software that follows up when someone says, ‘I’m interested.’",
  /**
   * Set NEXT_PUBLIC_SITE_URL in your Vercel or Hostinger environment
   * when pointing a production custom domain to enable canonical links and sitemap hosts.
   */
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
  /**
   * Optional form endpoint (e.g. Formspree, Basin, or your own API route).
   * When empty, Contact uses local project-brief generation ("Download project brief")
   * as specified for the studio concept deployment.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  /**
   * Concept deployment notice: set to false once real client case studies and
   * verified business details are added.
   */
  isConceptDeployment: true,
  /**
   * Owner-provided contact details (leave empty until verified by the studio owner).
   */
  contactDetails: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
    location: process.env.NEXT_PUBLIC_STUDIO_LOCATION || "",
    socialLinks: [] as { label: string; href: string }[],
  },
} as const;
