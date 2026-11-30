---
title: "Agentic software development: an inner look at how we work at Ippocra"
categories: news
excerpt: "It's not a demo. It's a colleague that touches 38 repositories, opens 589 PRs, and lets a human decide whether to merge. An inner look at agentic software development at Ippocra."
lang: en
description: "How agentic development works at Ippocra: 38 repos, 589 PRs, a human on every merge. Eight months of real numbers."
keywords: agentic software development, Sara26-aa, commits, pull requests, local AI, ILAI, Ippocra, agentic development, AI for developers, AI colleague, repositories, code review, features, fixes, security
page_id: agentic-software-development-ippocra
header:
    teaser: /assets/images/screenshots/agentic-software-development-inner-look.webp
classes: wide
tags: ilai, ai
---

<p style="text-align:center;">
  <img src="/assets/images/screenshots/agentic-software-development-inner-look.webp" alt="Watercolor: a human hand cuts a git branch, a crystalline teal hand grafts it — the handover" style="max-width:920px;width:100%;border-radius:12px;box-shadow:0 4px 24px rgba(15,59,46,0.10);margin:1.5rem 0;"/>
</p>
<p style="text-align:center;font-size:0.92rem;color:#5b6b63;margin-top:-0.6rem;">
  Eight months, 38 repositories, 1,696 commits. The peak is October: 422.
</p>

**"Can an agent really write code in production?"**

Yes. And we're not talking about a demo that works in a controlled environment. We're talking about 38 real repositories, across two GitHub organizations, with features deployed, bugs fixed, and security patches verified.

This is a window into how agentic software development works, inside, at Ippocra — one of <a href="/en/ilai/use-cases/">ILAI's specializations</a> we run every day.

## Who is Sara26-aa

Sara26-aa is our working user on GitHub. It's the name that appears in commits when <a href="/en/ilai/">ILAI</a> is writing the code. It's not a bot that generates scaffolds. It's a colleague that reads the context, proposes the change, opens the PR, and lets a human decide whether to merge.

Every commit you see with that name is the result of a cycle: the agent reads the repository, understands what's needed, writes the code, runs the tests, and opens a pull request. A human looks at the diff. If it's good, they merge. If not, the agent corrects.

## The numbers of eight months

**1,696 commits** from March to November 2026. **680 pull requests** opened, **589 merged**. **38 repositories** touched, from the CRM to invoicing, from the marketing site to the product backend.

The breakdown by commit type says more than the total:

- **608 features** (36%) — new functionality, implementation, component creation
- **478 fixes** (28%) — bugs, corrections, patches
- **32 security** — vulnerabilities, credentials, exposure
- **123 chore/infra** — CI, deployment, configuration, dependencies
- **52 tests**, **58 docs**, **33 refactors**

It's not just volume. It's mix. An agent that only writes features and doesn't fix things isn't a colleague: it's a technical debt generator. The fact that 28% of the work is fixes — bugs the agent found, understood, and corrected — says it's working on existing code, not just greenfield.

## Where it works

The top three repositories by volume:

- **ippocra-crm** — 335 commits, 832 files. The internal CRM, the system integrator that collects contacts, relationships, and data across the tools we already use. <a href="/il-crm-intelligente">See the specialization →</a>
- **mothership** — 248 commits. The ILAI control plane: billing, spend, plafond, portal.
- **ippocra-web** — 236 commits, 884 files. The product's web app.

Then: the marketing site (135 commits), the ILAI backend (77), the ILAI site (73 + 77 on ideallab-site), rendiconto (64), <a href="/bilbo-lasentinella-sulla-montagna">Bilbo</a> (52), Heimdall (44), sosoldi (35), faro-desktop (34), and 25 more repositories with contributions from 1 to 28 commits.

Each repository has a different story. Some were touched for weeks in a row, others for a single intensive week. The pattern isn't uniform: it's the pattern of a team working on multiple fronts.

<p style="text-align:center;">
  <img src="/assets/images/screenshots/sara26-aa-contributions-chart.webp" alt="Bar chart: Sara26-aa monthly commits from March to November 2026, peaking in October at 422" style="max-width:920px;width:100%;border-radius:12px;box-shadow:0 4px 24px rgba(15,59,46,0.10);margin:1.5rem 0;"/>
</p>

## The pace

Commits per month, peaking in October (422) with September second (380):

The average is **~10 commits per working day** and **~3.5 merged PRs per day**.

Compared to a team's pace:

- A full-time senior developer averages 800–1,200 commits/year and 100–200 PRs/year
- Sara26-aa: annual projection of **~2,550 commits** and **~880 PRs**
- In practice: **outpaces a single senior by 2-3x** and approaches a team of 3-4 devs

The difference isn't just the number. It's that there's no code review waiting, no context switching between two projects, no Tuesday afternoon when the dev is in a meeting and the code is waiting. The work moves forward the moment you give it to him.

## The process

Said "add support for X in repository Y," the cycle is this:

**Reads.** Opens the repository, reads the existing code, understands the structure, finds where the change fits. It doesn't start from zero: it starts from what's there.

**Proposes.** Writes the code, runs the tests, opens a pull request with the diff, the description, and the rationale. A PR that a human can read, approve, or reject.

**Verifies.** If the tests are green, the PR is ready. If they're red, it corrects and reopens. It doesn't merge on its own: the merge is always a human decision.

**Improves.** After the merge, if the code is touched by a bug or a subsequent feature, the agent updates it. It doesn't leave the code it wrote and walk away.

## What it's not

It's not a team replacement. It's an extra colleague. The code it produces is reviewed by a human before merge. The 589 merged PRs are 589 times a human looked at the diff, approved it, and pressed the button.

It's not a scaffold generator. The features it produces are features that work in production, with real data, for real clients.

It's not automation. Automation does the same thing every time. Sara26-aa reads the context, decides what to do, and adapts to the repository it's touching.

## The point

Eight months ago, Sara26-aa's first commit was on a pricing page. SEO, value proposition. Small.

Today it touches 38 repositories, writes features, fixes bugs, patches vulnerabilities, and generates the code that our clients use every day.

The number that matters isn't 1,696. It's that the work never stopped. There wasn't a single day when the code didn't move forward, because the colleague didn't stop working.

<em>Related: <a href="/en/ilai/">Welcome ILAI</a> · <a href="/bilbo-lasentinella-sulla-montagna">Bilbo: the sentinel on the mountain</a></em>
