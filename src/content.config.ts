import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One markdown file per case study. The file name is the URL:
// src/content/case-studies/dialpad-ucaas.md -> /case-studies/dialpad-ucaas
//
// Frontmatter holds the facts a reader scans (who, when, what changed).
// The body holds the story, in plain sections.
const caseStudies = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/case-studies" }),
  schema: z.object({
    // The outcome, worded as on the home page.
    title: z.string(),
    // One or two sentences: what the project was.
    summary: z.string(),
    company: z.string(),
    year: z.number(),
    // Who I worked with, as a scope line.
    team: z.string(),
    // Measured results: a figure and what it measures.
    outcomes: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  }),
});

export const collections = { caseStudies };
