# Funngro Website Revamp --- Project Specification

**Project type:** Two-page responsive website\
**Purpose:** Funngro design and development evaluation\
**Primary outcome:** A polished, accessible, SEO-friendly website
deployed to a public URL\
**Recommended stack:** React, Vite, JavaScript, Tailwind CSS, Lucide
React, Framer Motion (optional), Vercel

------------------------------------------------------------------------

## 1. Project Overview

Create a modern two-page website redesign for Funngro, a platform that
connects young people (Teenlancers) with companies and project
opportunities.

The website should communicate the value of learning through real
projects, building practical skills, gaining experience, and earning
through suitable opportunities. The design should feel trustworthy to
parents and companies while remaining energetic and approachable to
students.

This is an evaluation project. The implementation should demonstrate
strong visual design, responsive development, clear content hierarchy,
usability, and attention to SEO.

**Reference supplied in the brief:** https://rizz.funngro.com/KiKIl

Review the reference and the live Funngro brand before implementation.
Treat any statistics, claims, testimonials, logos, and app screenshots
as unverified until they can be confirmed from official sources. Do not
invent endorsements or performance claims.

------------------------------------------------------------------------

## 2. Goals and Success Criteria

### Goals

-   Present Funngro's purpose and value proposition clearly.
-   Explain how a student can discover and complete opportunities.
-   Make the primary calls to action easy to find.
-   Build a consistent visual system across both pages.
-   Deliver a fast, responsive, accessible experience.
-   Include useful, natural SEO content and metadata.
-   Deploy the finished site and provide a working public URL.

### Success criteria

-   Both pages render correctly on mobile, tablet, and desktop.
-   Navigation links and calls to action work as intended.
-   Content is original, readable, and relevant to the page.
-   Each page has a unique title, meta description, and one clear H1.
-   No broken images, dead links, console errors, or horizontal
    overflow.
-   The deployed website is publicly accessible without signing in.

------------------------------------------------------------------------

## 3. Target Audience

### Primary audience: Students / Teenlancers

Young people who want to: - Explore real-world projects and
opportunities. - Develop practical and professional skills. - Build
confidence and experience. - Understand how to get started and what to
expect.

### Secondary audience: Parents and guardians

People who want to understand: - What Funngro is. - How participation
works. - What kinds of opportunities are presented. - What safety,
eligibility, and supervision information is available.

### Tertiary audience: Companies

Organizations interested in understanding how Funngro connects them with
young talent and project support.

Use clear, responsible language. Do not imply guaranteed earnings,
guaranteed work, or universal eligibility.

------------------------------------------------------------------------

## 4. Information Architecture

The website contains exactly two primary pages:

  -----------------------------------------------------------------------
  Page                    Suggested route         Purpose
  ----------------------- ----------------------- -----------------------
  Home                    `/`                     Introduce Funngro and
                                                  encourage visitors to
                                                  explore or join

  How It Works            `/how-it-works`         Explain the Teenlancer
                                                  journey and answer
                                                  common questions
  -----------------------------------------------------------------------

Shared site elements: - Header and navigation - Brand logo - Primary and
secondary CTA styles - Footer - Typography and color system - Responsive
layout rules

External registration or app links should point to official Funngro
destinations after they have been verified. If a destination cannot be
verified, use a clearly marked placeholder during development and do not
publish a broken link.

------------------------------------------------------------------------

## 5. Page 1 --- Homepage

### 5.1 Header

Include: - Funngro logo or approved text-based brand treatment. -
Navigation: Home, How It Works. - Primary CTA: **Get Started** or **Join
Funngro**. - Mobile menu with keyboard-accessible open and close
controls.

The header should remain visually clear and consistent across both
pages. A sticky header is optional.

### 5.2 Hero section

Suggested headline:

> Your Skills. Your First Project. Your Future.

Suggested supporting copy:

> Discover opportunities to put your skills into action, learn through
> real projects, and build experience with Funngro.

Include: - Primary CTA: **Get Started** - Secondary CTA: **See How It
Works** - A relevant hero illustration, product mockup, or approved
screenshot. - A clear visual hierarchy and strong contrast.

Avoid unsupported promises such as guaranteed income or guaranteed
placement.

### 5.3 Trust / proof section

Show verified brand facts only. Possible content, if confirmed by
official sources: - Platform reach or community size. - Number of
participating companies. - Available project categories. - Verified
company logos or testimonials.

If reliable figures are unavailable, replace statistics with value
statements such as "Learn by doing," "Explore different project types,"
and "Build practical experience." Never fabricate numbers or
testimonials.

### 5.4 Opportunity categories

Introduce relevant categories only where supported by the current
Funngro offering. Potential examples to verify: - Content creation -
Social media and brand promotion - Research and data tasks - Design and
creative work - Technology-related projects

Use concise cards with an icon or illustration, a short description, and
consistent spacing.

### 5.5 Benefits section

Explain practical benefits in plain language: - Apply classroom learning
to real tasks. - Develop communication and collaboration skills. -
Explore interests and strengths. - Build a portfolio of completed
work. - Learn about professional expectations.

### 5.6 How it works preview

Show a short overview of the journey: 1. Explore the platform and
understand eligibility. 2. Create or complete the required profile. 3.
Discover suitable opportunities. 4. Follow project instructions and
submit work. 5. Receive feedback and build experience.

Confirm the actual process against official Funngro guidance before
publishing.

Add a link to `/how-it-works`.

### 5.7 Testimonials / social proof

Use only authentic, permissioned testimonials and approved logos. If
none are available, omit this section rather than inventing quotes.

### 5.8 FAQ preview

Include a few high-value questions and link to the full FAQ section on
the How It Works page.

### 5.9 Footer

Include: - Brand name and short description. - Links to Home and How It
Works. - Verified official social links, if available. - Official
contact, privacy, and terms links, if available. - Copyright notice.

------------------------------------------------------------------------

## 6. Page 2 --- How It Works

### 6.1 Hero

Suggested headline:

> Turn What You Know Into Real-World Experience.

Suggested supporting copy:

> Follow a clear path from exploring opportunities to completing
> projects, learning new skills, and growing your experience.

Include a CTA that leads to the verified official registration or app
destination.

### 6.2 Step-by-step journey

Explain the process with numbered steps and simple illustrations:

1.  **Explore Funngro** --- Learn what the platform offers and review
    eligibility requirements.
2.  **Set up your profile** --- Add accurate details and relevant
    skills, following official platform instructions.
3.  **Find an opportunity** --- Browse available projects and review
    their requirements.
4.  **Complete the project** --- Follow the brief, communicate clearly,
    and submit work by the stated deadline.
5.  **Learn and grow** --- Review feedback and use the experience to
    improve.

Validate this flow with the official platform before release. Adjust the
steps if the actual onboarding or project process differs.

### 6.3 Project categories

Provide a more detailed explanation of the categories confirmed to be
available on Funngro. Each category should include: - Category name. -
One- or two-sentence explanation. - Example task, clearly labelled as
illustrative if it is not an actual listing.

### 6.4 Skills students can develop

Potential skills to describe: - Communication - Time management -
Research - Creativity - Digital literacy - Problem solving - Teamwork

Do not claim that every project develops every skill.

### 6.5 Guidance and trust

Include a concise section that encourages visitors to: - Read project
requirements carefully. - Share accurate information. - Protect personal
information. - Ask a parent or guardian for guidance where
appropriate. - Review official terms, eligibility, privacy, and safety
guidance.

Do not invent platform policies. Link to official policy pages when
verified.

### 6.6 FAQ

Suggested questions: - What is Funngro? - Who can join as a
Teenlancer? - How do I find a project? - What kinds of projects are
available? - Do I need experience before starting? - How do I know
whether a project is suitable for me? - Where can I find official safety
and privacy information?

Answers must be checked against official Funngro information. For
eligibility, payments, age limits, and safety policies, do not guess.

### 6.7 Final CTA

Suggested headline:

> Ready to Put Your Skills Into Action?

Supporting copy:

> Explore the opportunities available on Funngro and take the next step
> in your learning journey.

CTA: **Get Started**

------------------------------------------------------------------------

## 7. Visual Design Direction

### Recommended direction

A modern, vibrant, student-focused startup aesthetic: - Friendly and
energetic, but not childish. - Strong typography and clear content
hierarchy. - Generous whitespace. - Rounded cards and buttons used
consistently. - Bright accent colors balanced with neutral
backgrounds. - Simple illustrations or genuine product visuals. - Subtle
motion only where it improves comprehension.

The design should respect Funngro's existing brand identity. Inspect the
official logo, colors, and current product before finalizing the
palette.

### Design tokens

Create reusable CSS variables or Tailwind theme tokens for: - Primary
brand color - Secondary/accent color - Main background - Surface/card
background - Main text - Muted text - Border color - Success and error
states - Border radius - Spacing scale - Shadow scale

### Typography

Use a legible modern sans-serif font. Suggested options include Inter,
Manrope, or a verified brand font. Use a consistent type scale for: -
H1 - H2 - H3 - Body - Small supporting text - Buttons and navigation

### Interaction and motion

Optional enhancements: - Subtle card hover states. - Short entrance
transitions. - Button hover and focus states. - Smooth anchor scrolling
where appropriate.

Respect `prefers-reduced-motion`. Motion must not delay access to
content or controls.

------------------------------------------------------------------------

## 8. Responsive Requirements

Design and test at representative viewport widths:

  Device           Approximate width
  -------------- -------------------
  Small mobile                360 px
  Large mobile                430 px
  Tablet                      768 px
  Laptop                     1366 px
  Desktop                    1440 px

Requirements: - No horizontal scrolling. - Navigation adapts to small
screens. - Cards stack or reflow naturally. - Text remains readable
without zooming. - Buttons have comfortable touch targets. - Images
scale without distortion. - Sections maintain consistent spacing.

------------------------------------------------------------------------

## 9. SEO Requirements

### Page metadata

**Homepage** - Suggested title:
`Funngro | Explore Projects and Build Skills` - Suggested description:
`Discover project opportunities with Funngro. Explore ways to apply your skills, gain practical experience, and learn through real-world projects.`

**How It Works** - Suggested title:
`How Funngro Works | A Guide for Teenlancers` - Suggested description:
`Learn how to explore Funngro, understand project opportunities, follow project requirements, and build practical experience.`

Review wording against the final page content and current search intent
before launch.

### Keyword themes

Use naturally, without keyword stuffing: - Funngro - Teenlancer -
student project opportunities - projects for students - practical skills
for students - student learning and experience - real-world projects

Do not make unsupported claims about earnings or employment.

### Technical SEO

-   Unique `<title>` and meta description on each page.
-   One descriptive H1 per page.
-   Logical H2/H3 hierarchy.
-   Semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
-   Descriptive image `alt` text.
-   Descriptive internal link text.
-   Canonical URL for each page.
-   Open Graph title, description, and image.
-   `robots.txt`.
-   XML sitemap containing both public routes.
-   Clean route paths.
-   Avoid duplicate page content.
-   Add structured data only when accurate and appropriate.
-   Ensure important content is present in the rendered HTML and
    accessible to search engines.

------------------------------------------------------------------------

## 10. Accessibility Requirements

Aim for WCAG 2.2 AA-aligned practices: - Sufficient text and control
contrast. - Keyboard-accessible navigation and interactive elements. -
Visible focus indicators. - Meaningful link and button labels. - Proper
form labels if forms are added. - Useful alternative text for
informative images. - Empty alt text for decorative images. - Correct
heading order. - Reduced-motion support. - Do not communicate important
information through color alone.

------------------------------------------------------------------------

## 11. Technical Architecture

### Recommended stack

-   **React + Vite:** application and development tooling.
-   **JavaScript:** application logic.
-   **Tailwind CSS:** responsive styling and design tokens.
-   **Lucide React:** consistent icons.
-   **Framer Motion:** optional animation library.
-   **Vercel:** deployment and hosting.

Keep dependencies lightweight. Do not add a backend unless the brief or
verified platform integration requires one.

### Suggested project structure

``` text
funngro-revamp/
├── public/
│   ├── images/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Button.jsx
│   │   ├── SectionHeading.jsx
│   │   └── ProjectCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── HowItWorks.jsx
│   ├── data/
│   │   └── content.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── README.md
└── spec.md
```

Use React Router if client-side routing is needed. Configure the hosting
platform so direct visits to `/how-it-works` work correctly.

------------------------------------------------------------------------

## 12. Performance Requirements

-   Optimize and compress images.
-   Prefer modern image formats such as WebP or AVIF where supported.
-   Set image dimensions to reduce layout shifts.
-   Lazy-load below-the-fold images.
-   Avoid unnecessarily large JavaScript dependencies.
-   Use font loading strategies that minimize layout shifts.
-   Keep animations lightweight.
-   Test with Lighthouse or PageSpeed Insights.

Suggested quality targets (aims, not guarantees): - Lighthouse
Performance: 85+ - Accessibility: 90+ - Best Practices: 90+ - SEO: 90+

Investigate and fix major issues rather than optimizing only for a
score.

------------------------------------------------------------------------

## 13. Content and Asset Rules

-   Use official Funngro brand assets where permitted.
-   Do not copy another website's proprietary design or text.
-   Do not fabricate customer logos, testimonials, statistics, or
    project listings.
-   Use properly licensed imagery or original illustrations.
-   Add meaningful alt text.
-   Verify all external URLs before launch.
-   Keep copy concise, specific, and understandable to students and
    parents.
-   Clearly distinguish illustrative examples from actual platform
    offerings.

------------------------------------------------------------------------

## 14. Testing Checklist

### Functionality

-   [ ] Homepage loads at `/`.
-   [ ] How It Works loads at `/how-it-works`.
-   [ ] Header navigation works on both pages.
-   [ ] Mobile menu opens, closes, and supports keyboard use.
-   [ ] All CTA links lead to verified destinations.
-   [ ] Footer links work.
-   [ ] No broken images or missing assets.
-   [ ] Direct navigation and refresh work on both routes.

### Visual and responsive

-   [ ] Test at 360 px, 430 px, 768 px, 1366 px, and 1440 px.
-   [ ] No horizontal overflow.
-   [ ] Typography and spacing are consistent.
-   [ ] Cards and buttons have consistent styles.
-   [ ] Hover, focus, and active states are visible.
-   [ ] Reduced-motion preference is respected.

### SEO and accessibility

-   [ ] Unique title and description on both pages.
-   [ ] One H1 per page.
-   [ ] Semantic headings and landmarks.
-   [ ] Image alt text reviewed.
-   [ ] Keyboard navigation tested.
-   [ ] Contrast checked.
-   [ ] Sitemap and robots.txt available.
-   [ ] Canonical and social metadata reviewed.

### Quality

-   [ ] No console errors.
-   [ ] No dead links.
-   [ ] Lighthouse audit reviewed.
-   [ ] Public deployment tested in an incognito window.

------------------------------------------------------------------------

## 15. Deployment and Submission

1.  Build and test both pages locally.
2.  Push the project to a GitHub repository.
3.  Import the repository into Vercel.
4.  Deploy and confirm the build succeeds.
5.  Test the public homepage and `/how-it-works` route.
6.  Verify the website on mobile and desktop.
7.  Copy the public website URL.
8.  Paste the URL into the Funngro evaluation form's **Remark** section.
9.  Keep the GitHub repository and deployment available in case the
    evaluator wants to review the work.

### Suggested remark

> Completed the two-page Funngro website revamp with a responsive
> design, SEO-friendly content, and clear navigation. Live website:
> \[PASTE YOUR DEPLOYED WEBSITE URL\]

Only submit after replacing the placeholder with the working public URL.

------------------------------------------------------------------------

## 16. Final Deliverables

-   [ ] Two-page responsive website.
-   [ ] Homepage and How It Works page.
-   [ ] Shared reusable components and consistent design system.
-   [ ] SEO metadata and technical SEO files.
-   [ ] Verified content, links, and visual assets.
-   [ ] Public Vercel deployment URL.
-   [ ] GitHub source repository.
-   [ ] Live website URL submitted in the evaluation remark section.

**Definition of done:** The project is complete when both pages are
polished, responsive, functional, checked for SEO and accessibility
basics, deployed publicly, and the live URL is ready to submit.

------------------------------------------------------------------------

## 17. Important Evaluation Mindset

Treat this as a professional handoff: - Follow the brief before adding
extra features. - Prioritize clarity and execution over unnecessary
complexity. - Make design decisions consistent across both pages. -
Verify claims and links instead of guessing. - Test the deployed
website, not just the local development version. - Keep the repository
organized and the README useful.

A strong, reliable, finished website is more valuable than an ambitious
design with broken interactions.
