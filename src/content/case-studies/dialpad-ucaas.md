---
title: Grew integration adoption by half, to 38% of orgs
summary: Dialpad’s integrations were buried in settings, so few people used them. I moved them into the places agents already work, the sidebar, the live call and call history.
company: Dialpad
year: 2025
team: Sole designer, with 3 PMs and 9 engineers
outcomes:
  - value: 25% → 38%
    label: of active orgs using integrations, within 3 weeks
  - value: 2x
    label: integration actions per day
  - value: "−35%"
    label: setup friction
  - value: "−22%"
    label: support tickets about integrations
  - value: "+18"
    label: integration NPS
---

<!--
  Order: each section answers the question the one before it raises.
  Context: what is this? -> Problem: what was wrong? -> Root cause: why?
  -> Approach: what was the idea? -> Solution: what did you make?
  -> System: will it last? -> Impact: did it work? -> Next.
-->

## Context

Dialpad is a calling, messaging and contact center app used by more than 30,000 businesses.

Its users, mostly sales and support agents, also work in a CRM or helpdesk like Salesforce or Zendesk. Integrations connect the two, so every call is logged to the right customer. Admins turn them on, and agents are meant to use them on every call.

## Problem

Only 25% of active orgs used integrations. Agents without them switched between Dialpad and Salesforce 100 to 250 times a day and logged calls by hand. Missed logs meant redoing work and left CRM data inconsistent.

## Root cause

I used AI to sort through 400+ Jira tickets, studied usage and support data, and interviewed 22 users. Three things stood out:

1. **People didn't know integrations existed.** 5 of 6 users had never heard of them. They were buried in a profile panel, far from calls and messages.
2. **They weren't there when needed.** Agents couldn't log anything to the CRM during a call, and afterwards nothing linked the call to its record.
3. **The product treated them as settings.** So did past fixes: a settings button nobody saw, and a pop-up that interrupted calls and got closed.

So the problem wasn't how integrations looked, but where they lived. If a tool isn't there when you need it, people won't use it.

![Dialpad before the redesign, with the Salesforce integration inside the contact profile panel](/case-studies/dialpad-ucaas/integrations-before.png "Before. Salesforce sat at the bottom of the profile panel, away from the call.")

## Approach

The obvious fix was to make integrations more visible, and past attempts had already failed at that. Instead I asked: what happens around a call, and where would an integration actually help?

That gave three moments, each with a home in the app:

- **Finding a tool:** the sidebar
- **During a call:** the call pill, to log and sync without leaving Dialpad
- **After a call:** conversation history, to see what was logged

And a banner, so people actually find them.

I chose this over a central integrations hub, because agents don't go looking for tools. Zoom and RingCentral had come to the same answer.

## Solution

### Finding a tool: the sidebar

A panel listing CRM, helpdesk and productivity tools, with setup that shows one step at a time. Tested with Salesforce pilot groups first.

![The new integrations panel in the sidebar, showing a connected Salesforce account](/illustrations/image.png "The sidebar panel, here just after connecting Salesforce.")

### During a call: the call pill

The card for a live call now logs and syncs it to the CRM in one tap. No switching apps, no typing it twice.

![A call card in a conversation, with a call summary, CRM tags and action items](/case-studies/dialpad-ucaas/call-pill.png "The call pill. Summary, CRM tags and next steps, inside the conversation.")

### After a call: conversation history

Each conversation shows the CRM record it was synced to, so agents see the full context without opening another app.

![Conversation history table with an Integrations column for each call](/case-studies/dialpad-ucaas/conversation-history.png "Conversation history. The Integrations column shows which calls synced to the CRM.")

### Getting found: the banner

None of this helps if nobody finds it. The banner appears only when someone does a task an integration would save, like logging a call in Salesforce by hand or switching apps mid-call, and at most once per session.

![Opportunity map plotting moments by value and context, such as onboarding, receiving a call and switching to Salesforce](/case-studies/dialpad-ucaas/banner-opp-map.png "Moments mapped by value and context. The banner only shows in the top right.")

The first version failed testing. 9 of 11 users got that Dialpad works with Salesforce, but only 3 saw why it mattered. One said, "I don't have time to read a paragraph." So I cut the text and made the key line stand out.

In round two, 10 of 11 got it right away, 8 turned the integration on during the test, and no one felt interrupted. Clarity scores rose from 42% to 87%, and click-through from 3% to 73%.

![Inbox with a banner at the top reading Salesforce is ready to connect, with a Connect button](/case-studies/dialpad-ucaas/system-banner.png "The final banner. One line, one button.")

## System

I wrote it up as rules engineering could reuse: when each surface shows up, which wins if two compete, and the shared components behind them. Engineering used it for later integrations, and it became Dialpad's integration design guidelines.

## Impact

The banner got integrations turned on. The sidebar, call pill and history kept them in daily use.

- **Testing:** more people finished logging and syncing calls, in fewer steps, across all customer tiers
- **Interviews:** users said integrations now showed up when they needed them, admins found setup clearer, and admin satisfaction rose among enterprise customers

## Beyond design

- Covered for one of the three PMs during his three-week parental leave, and pushed back my two-week vacation, to ship on time for our largest enterprise customer
- Coded the interaction animations with engineering when they were short on time
- Made the product screens used in marketing videos and promos

## Next

Use AI to suggest the right integration for each person, based on their role and how they work.
