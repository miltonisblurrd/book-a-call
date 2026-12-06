---
title: "Do you build web apps with role-based UI states?"
description: "Clear UI for every user role."
category: "Web Product Development"
categorySlug: "web-product-development"
titleTag: "Role-Based Web App UI"
metaDescription: "Yes. BLURRD designs role-based UI for office, customer, and crew views, with the permissions decided before the screens so each person sees the job they actually do."
---

Yes. We design and build screens that change with the person's role. Done right, that feels like the app knows what you came to do. Done wrong, buttons disappear and nobody knows why.

## How role-based UI is planned

**Roles mapped before screens**

- A permission list for what each role can see, edit, and delete
- Navigation and a home screen for that role's actual tasks
- Shared components with role-aware variants, so the logic doesn't fork into three apps

**Edge cases handled before launch**

- What happens when someone loses access mid-session
- Empty states for a role that has no jobs yet, or is waiting on approval
- Gated features that explain the limit instead of hiding the control

**Patterns reused across the app**

- One component set, with the role baked into the variant
- A clear cue when something is read-only
- A pass through each role before launch

Users should never have to guess why a colleague can see a record they can't.

## The roles we design for

Office, customer, and crew are the usual three. The office sees every lead, schedule, and invoice. The customer sees their job, the photos, and a way to pay. The crew sees today's assignments, the address, and a place to upload photos. Each role gets the navigation for that job, not a smaller copy of the admin screen. We decide the permissions before we draw the screens.

If the product serves more than one kind of user, see [operating systems](/services/operating-systems) or [book a call](/book-a-call) to scope the build.
