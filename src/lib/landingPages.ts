/**
 * The ad landing pages under /lp. One entry per Google Ads ad group, so the
 * page a visitor lands on repeats the words they searched and the ad
 * promised (message match). Plain data: src/components/marketing/LandingPage.tsx
 * turns an entry into the page, and a test holds the copy to the house
 * style. Every page is noindex, so none of them competes with the homepage
 * in search.
 *
 * The marketing playbook's "Headlines and message match" table is the source
 * for these headlines. When a headline test finishes, change it here.
 */

export type LandingSlug = "pricing" | "estimates" | "job-profit" | "wip";

/** A product section a page can show, each with its preview from the sample company. */
export type LandingSection = "feed" | "breakdown" | "estimate" | "tracked" | "wip";

export interface LandingPageConfig {
  slug: LandingSlug;
  /** Browser tab and search snippet title (the site adds "| JobProfitAI"). */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  /** The preview under the hero buttons. */
  heroPreview: LandingSection;
  /** The product sections, in order, after the QuickBooks comparison. */
  sections: LandingSection[];
}

export const LANDING_PAGES: Record<LandingSlug, LandingPageConfig> = {
  pricing: {
    slug: "pricing",
    metaTitle: "Find the jobs you're underpricing",
    metaDescription:
      "JobProfitAI works with QuickBooks and ranks what to change on your pricing by what it's worth in dollars, from your own finished jobs. 14 days free, no credit card.",
    eyebrow: "Pricing, from your own jobs",
    headline: "Find the jobs you're underpricing, and what it's costing you",
    subhead:
      "Works with QuickBooks. JobProfitAI compares your finished jobs and ranks what to change on your pricing by what it's worth in dollars.",
    heroPreview: "feed",
    sections: ["breakdown", "estimate", "tracked"],
  },
  estimates: {
    slug: "estimates",
    metaTitle: "Check every estimate before you send it",
    metaDescription:
      "Each pending QuickBooks estimate, checked against what your own finished jobs of the same type really cost, before the customer sees it. 14 days free, no credit card.",
    eyebrow: "Estimate Check",
    headline: "Check every estimate against your own past jobs, before you send it",
    subhead:
      "Each pending QuickBooks estimate, costed from its hours and items where the lines list them, and checked against what your finished jobs of the same type really cost.",
    heroPreview: "estimate",
    sections: ["feed", "breakdown", "tracked"],
  },
  "job-profit": {
    slug: "job-profit",
    // Rewritten 2026-12-11 for message match: almost every paid click in this
    // ad group searched "job costing in QuickBooks" (how-to searches), and the
    // old headline ("QuickBooks job profit, plus what to change and what it's
    // worth") didn't say whether the page was for them.
    metaTitle: "Job costing for QuickBooks Online",
    metaDescription:
      "Putting costs on jobs in QuickBooks Online? See the profit on every job, the costs not on a job yet, and what to change on your pricing. 14 days free, no credit card.",
    eyebrow: "Job costing for QuickBooks Online",
    headline: "Job costing in QuickBooks Online, with the profit on every job and what to change",
    subhead:
      "If your costs go on Projects, customers or Classes, JobProfitAI shows the profit on every job with labor at your QuickBooks cost rates, lists the costs that aren't on a job yet, and ranks what to change on your pricing in dollars.",
    heroPreview: "feed",
    sections: ["estimate", "breakdown", "tracked"],
  },
  wip: {
    slug: "wip",
    // Contract values come from QuickBooks estimates; each open job's cost
    // budget is added in JobProfitAI (a job without one, or a percent
    // complete, is listed as needing it). So no "automatically".
    metaTitle: "Your WIP report from your QuickBooks jobs",
    metaDescription:
      "The WIP schedule banks and bonding companies ask for, from your QuickBooks jobs and estimates, plus what to change on your pricing. 14 days free, no credit card.",
    eyebrow: "WIP report for QuickBooks",
    headline: "Your WIP report from QuickBooks, plus what to change and what it's worth",
    subhead:
      "The bank-ready WIP schedule, plus what a WIP report can't tell you: what to change on your pricing, ranked in dollars.",
    heroPreview: "wip",
    sections: ["feed", "estimate", "tracked"],
  },
};

export const LANDING_SLUGS = Object.keys(LANDING_PAGES) as LandingSlug[];
