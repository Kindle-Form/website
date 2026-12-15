# KindleForm homepage | Implementation brief for Luiz

## Instructions for the coding tool

Implement the seven sections below in the existing KindleForm homepage repository. Use the supplied copy verbatim. Section numbers, field instructions and bold labels such as “Heading” are implementation notes. Work in a branch or preview and return a reviewable diff. Leave production deployment to Luiz.

The audience is small and midsize business owners across industries. Help an owner recognize a costly process, understand how we decide whether a change is worthwhile, and describe their problem. The primary conversion is a successfully delivered inquiry.

### Preserve the design and working behavior

- Inspect the current source, shared components, forms and scripts first. Capture desktop and mobile screenshots before editing. Match sections by visible headings if the IDs below differ. Preserve public anchors and working deep links.
- Reuse the existing fonts, colors, spacing, widths, card styles, typography, buttons, icons, focus states, breakpoints and navigation behavior. Extend current components. Keep existing hero composition and heading line breaks. No new theme, UI library, stock imagery or new dependencies.
- Remove the unrelated consumer app promotion from the homepage and its menu entry. If Products becomes empty, remove that menu and its unused handlers on this page. Preserve all standalone product, support, privacy and terms pages and incoming URLs. Check for legacy fragment links before removing their targets. Preserve any required footer links.
- Keep the logo, What we do, Our process and Let’s talk navigation. Keep the footer. Avoid industry-specific campaigns, demo requests, unverified savings claims and testimonials.
- Replace existing sections in place and add only the value and founder sections. Use the order below. If a change is already present, avoid duplicating it.

## 1. Hero · #kf-top

**Eyebrow** — Practical solutions for small and midsize businesses

**Heading** — Your business. Your process. Made easier.

**Body** — We help businesses save time, reduce operating costs, and create room to grow. We identify what’s slowing you down, evaluate what it’s costing you, and implement practical solutions built around how you work.

**Primary button** — Tell us what you’d like to improve

**Target** — #kf-contact

**Helper** — You don’t need to know the solution. Start with a conversation.

Keep the existing “Built around you” panel and the strip “Keep what already works / Agree before we build / Measure the improvement.”

## 2. What we do · #kf-help

**Eyebrow** — Sound familiar?

**Heading** — The work behind the work.

**Body** — Which of these gets in the way of running your business?

Use the existing example cards. Six total, arranged in two rows of three on wide screens and using the existing responsive grid on smaller screens.

| Card heading | Card copy |
| --- | --- |
| Entering the same information again. | Capture details once and get them where they’re needed, with checks along the way. |
| Preparing documents from scratch. | Turn existing information into a draft, quote, or report your team can review. |
| Chasing missing details and updates. | Simplify follow-ups and make it clear who’s responsible for the next step. |
| Working across disconnected systems. | Connect the tools you use so your team spends less time moving information between them. |
| Struggling to see how the business is doing. | Bring key numbers together so you can spot delays, track costs, and make decisions sooner. |
| Taking on more work without adding overhead. | Find out where work backs up and what would help your team handle more business. |

## 3. Business value · replace “A solution shaped around your business.”

**Heading** — Is it worth fixing?

**Body** — Before recommending a change, we look at what the current process costs you and what you could gain by improving it.

Reuse the current section styling. Present these as four compact labeled lines, not another full card grid.

- **Time** — How many hours go into the work, including follow-ups and corrections?
- **Money** — What do you spend on overtime, outside help, software, or rework?
- **Capacity** — What could your team take on if you got that time back?
- **Return** — Would the benefit justify the cost of making and maintaining the change?

**Example** — Suppose three people each spend five hours a week on the same process. Over 50 working weeks, that’s 750 hours. Cutting the time in half would free up 375 hours a year. That could mean less paid overtime or room to serve more customers. The cash savings depend on which expenses actually fall.

**Closing line** — Sometimes a simpler process or a feature you already pay for is enough. When it makes sense, we can connect your systems or build custom software.

Keep this example static and clearly hypothetical. Defer the interactive calculator to a separate release.

## 4. Our process · #kf-process

**Eyebrow** — How we work together

**Heading** — Understand. Agree. Solve.

**Body** — We agree on what success looks like before we build, then check the results together.

Reuse the existing five numbered steps.

1. **Understand your business** — Show us how the work gets done today and where it gets difficult.
2. **Measure the problem** — Together, we estimate the time, costs, errors, or missed opportunities involved and choose what to measure.
3. **Agree on a plan** — We compare options, from changing a process to connecting tools or building software. You review the scope, cost, timeline, and expected benefits before approving the work.
4. **Implement and test** — We put the agreed changes in place, test them with your team, and show you how to use them.
5. **Check the results** — We compare the results with where you started and identify anything that still needs attention.

Replace the old scope-alignment disclaimer with this line. Preserve the distinction between discovery and approval to implement.

**Closing line** — Agreeing on the problem doesn’t commit you to implementation.

## 5. Project example · existing construction card

**Eyebrow** — A project in progress

**Heading** — Simplifying construction bidding

**Body** — We’re working with a general contractor to improve how the team prepares trade scopes, invites subcontractors, collects proposals, and compares bids.

**Measurement line** — To evaluate the impact, we’d compare the time spent preparing invitations, the share of invited subcontractors who submit proposals, and the follow-up work each bid requires.

**Button** — Ask us about this project

Keep the existing project inquiry action and #kf-project-interest hook. Verify it reaches the form without overwriting anything a visitor has already typed. Do not publish customer names, project documents or performance claims.

## 6. Founders · immediately before contact

**Heading** — Meet the people behind KindleForm

**Body** — Chris and Luiz first worked together on the same product development team at Peek. Together, they bring more than 20 years of technology experience across healthcare, travel, financial services, and logistics.

Use two compact profiles with linked names. Use approved headshots if available, otherwise keep both profiles text-only. No placeholder portraits.

- [Christopher King](https://www.linkedin.com/in/cking14/) — **Co-founder, Product Management**  
  Chris works with owners and their teams to understand the problem, weigh the options, and define how to measure success.
- [Luiz Miranda](https://www.linkedin.com/in/mirandaluiz/) — **Co-founder, Software Engineering**  
  Luiz evaluates what your current tools can do and designs, builds, and tests the connections or custom software you need.

## 7. Inquiry · #kf-contact

**Eyebrow** — Let’s start with your business

**Heading** — What would you like to improve?

**Body** — Tell us what happens today and where you run into trouble. A few sentences are enough.

**What happens next** — We’ll review your inquiry and get in touch to learn more. If there’s a potential fit, we’ll arrange a short discovery conversation.

**Helper** — No commitment to a project.

**Form title** — Tell us about the challenge

| Field in display order | Required | Implementation |
| --- | --- | --- |
| Your name | Yes | Keep text input |
| Business name | No | Mark optional. Remove required checks at every layer |
| Email address | Yes | Keep email validation |
| Phone number | No | Keep telephone input |
| What would you like to improve? | Yes | Keep textarea and existing payload key |
| How often does this happen? | No | Keep existing choices |
| What do you use to handle it today? | No | Keep text input |

**Textarea helper** — What takes too much time, costs too much, or gets in the way of growth?

**Privacy reminder** — Describe the process in general terms. Please leave out confidential information, patient or client records, and protected health information (PHI).

Place the reminder beside the textarea, before submission. Associate the helper and reminder with the textarea using aria-describedby. Keep the separate notice “We’ll use your details to review and respond to this inquiry.”

**Submit button** — Start a conversation

Preserve the endpoint, field names, delivery routing, spam controls and error handling. Verify the API, validation schema, persistence and notification template accept a missing business name. If any required backend change is outside this repository, flag it and retain the original required state until both sides can ship together.

**Success message after server confirmation** — Thanks for reaching out. We’ve received your inquiry and will follow up by email.

**Failure message** — We couldn’t send your inquiry. Please try again.

Preserve the visitor’s entries on failure. Prevent double submissions and announce status changes accessibly.

## Measurement and release checks

Use the existing analytics provider and consent settings if available. Reuse equivalent existing events to avoid double counting. If no provider exists, document the gap and leave tracking setup for a separate decision.

| Event | Trigger |
| --- | --- |
| contact_cta_click | Contact link activated. Only send placement from nav, hero or project |
| inquiry_start | First user edit on the form, once per page load |
| inquiry_success | Server confirms successful submission, once per inquiry |
| inquiry_error | Submission fails. Only send a generic category |

Never send form values, free text, identifiers, raw URLs or error details to analytics. Use existing channel attribution where available. Track qualified conversations, proposals and wins separately in the sales process. Assess performance by qualified inquiries per visitor and wins per qualified inquiry.

### Before handing back to Luiz

- Run available build, lint and test commands. Report only checks actually run.
- Check 375, 768 and 1440 px layouts, keyboard focus, text wrapping, contrast, menu behavior, anchor offsets and absence of horizontal scrolling.
- Verify both founder links and every inquiry entry point. Check old product support and legal URLs still work.
- Use synthetic data and a test endpoint or staging inbox. Test missing optional fields, invalid email, missing required values, retries, duplicate clicks and successful delivery. Distinguish server acceptance from confirmed inbox delivery. No live customer messages.
- Verify the example arithmetic and confirm the page contains no guaranteed savings or implied customer results.
- Return a short list of changed files, before/after screenshots or preview link, test results and any unresolved issues. Do not deploy.
