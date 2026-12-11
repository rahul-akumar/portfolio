// Shared by the home page and the case-study pages.

// Work grouped by company, newest first, so the list doubles as experience.
// A project with an href links to its case study once that case study is
// written, and reads "Soon" until then. A row without an href is plain text.
// Dialpad figures come from each case study's outcomes section.
// Case-study pages follow this order for their "Next" link.
export const companies = [
  {
    name: "Motive",
    period: "2026 - present",
    projects: [
      {
        title: "Created Compliance Hub, a new product line for the UK",
        href: "/case-studies/motive-compliance-hub",
      },
      {
        title: "Created Security Hub, a new product line for Mexico",
        href: "/case-studies/motive-security-hub",
      },
      {
        title: "Created Privacy Mode for all drivers",
        href: "/case-studies/motive-privacy-mode",
      },
    ],
  },
  {
    name: "Dialpad",
    period: "2023 - 2025",
    projects: [
      {
        title: "Grew integration adoption by half, to 38% of orgs",
        href: "/case-studies/dialpad-ucaas",
      },
      {
        title: "Nearly doubled use of Dialpad in Salesforce, to 76% of reps",
        href: "/case-studies/dialpad-cti",
      },
      {
        title: "Cut time to transfer a call by 21%",
        href: "/case-studies/dialpad-call-bar",
      },
    ],
  },
  {
    // Earlier roles, kept to one line in the same shape as the groups above.
    name: "Previously",
    period: "2014 - 2023",
    projects: [{ title: "Airtel, Verizon, Grant Thornton, GlobalLogic" }],
  },
];

export const contactLinks = [
  { label: "Mail", href: "mailto:rahulakumar93@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rahul-akumar" },
  { label: "Resume", href: "/rahul-resume.pdf" },
];
