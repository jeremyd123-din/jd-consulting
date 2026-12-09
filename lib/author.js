// Site author shown on every blog post (byline, author card and structured data).
// Edit the bio here; it applies to all posts.
export const siteAuthor = {
  name: "Jeremy Dingott",
  jobTitle: "Founder, JD Consulting",
  aboutUrl: "https://jdconsulting.io/about",
  linkedinUrl: "https://www.linkedin.com/in/jeremy-dingott/",
  image:
    "https://cdn.sanity.io/images/43asr5os/production/3f1c13e71cba1ab8333470a4f806787238044783-789x720.jpg?rect=120,20,560,560&w=400&h=400&fit=crop",
  bio: "Jeremy Dingott is the founder of JD Consulting, a Chicago based digital marketing consultancy. He holds a marketing degree from the University of Illinois Urbana-Champaign and has spent more than 15 years in paid search, SEO and analytics, leading search teams and managing ad programs for companies of all sizes. Today he runs Google Ads, LinkedIn Ads, SEO and AI search programs for businesses in legal, real estate, financial services, healthcare, life sciences and hospitality, and measures success by revenue rather than lead volume.",
  alumniOf: "University of Illinois Urbana-Champaign",
  knowsAbout: [
    "Google Ads",
    "Search engine optimization",
    "AI search optimization",
    "LinkedIn Ads",
    "Google Analytics 4",
    "HubSpot",
  ],
};

export const siteOrganization = {
  name: "JD Consulting",
  url: "https://jdconsulting.io",
};

// schema.org Person, reused by the post JSON-LD
export const authorJsonLd = {
  "@type": "Person",
  name: siteAuthor.name,
  url: siteAuthor.aboutUrl,
  image: siteAuthor.image,
  jobTitle: siteAuthor.jobTitle,
  description: siteAuthor.bio,
  sameAs: [siteAuthor.linkedinUrl],
  alumniOf: { "@type": "CollegeOrUniversity", name: siteAuthor.alumniOf },
  knowsAbout: siteAuthor.knowsAbout,
  worksFor: {
    "@type": "Organization",
    name: siteOrganization.name,
    url: siteOrganization.url,
  },
};
