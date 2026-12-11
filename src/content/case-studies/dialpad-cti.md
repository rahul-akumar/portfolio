---
title: Nearly doubled use of Dialpad in Salesforce, to 76% of reps
summary: Dialpad’s calling panel inside Salesforce worked differently from the Dialpad app, so fewer than half of reps used it. I rebuilt it as the app they already knew, and moved logging into the call.
company: Dialpad
year: 2025
team: Sole designer, with 1 PM and 2 engineers
outcomes:
  - value: 40% → 76%
    label: of reps using it
  - value: "−22%"
    label: average call handling time
  - value: "+31%"
    label: task success in usability tests
---

<!--
  Order: each section answers the question the one before it raises.
  Context: what is this? -> Problem: what was wrong? -> Root cause: why?
  -> Approach: what was the idea? -> Solution: what did you make?
  -> System: will it last? -> Impact: did it work? -> Next.
-->

## Context

Dialpad is a calling, messaging and contact center app used by more than 30,000 businesses.

Many of its users, mostly sales and support reps, spend the day in a CRM like Salesforce. Dialpad's CTI is built into the CRM: a panel where they make and take calls and log them, without leaving the customer record.

## Problem

Only 40% of reps used it. The panel was cluttered and worked differently in each CRM and from the Dialpad app. Controls were easy to miss or hit by mistake, and calls could only be logged after hanging up. None of Dialpad's AI was there either, like live transcripts or Playbooks, the checklists that guide reps through a call.

## Root cause

I audited every flow in the old panel, from dialing and messaging to search, settings and logging after a call, and interviewed sales and support reps. Three things stood out:

1. **It was a different product.** Its layout, icons and words didn't match the Dialpad app, so nothing reps knew carried over. Support teams asked for controls that worked the same everywhere.
2. **Logging came after the call.** There was no way to log, add notes or create a task while talking. Sales reps wanted logging in fewer clicks.
3. **Too much in too little space.** The panel is narrow and sits inside the CRM's page, and every control fought for that space.

So reps weren't avoiding a feature, they were avoiding a second app to learn.

![Salesforce account page with the old Dialpad panel open in the corner, showing Powerdialer mode and recent calls](/case-studies/dialpad-cti/cti-before.png "Before. A panel unlike the Dialpad app, with logging left to Salesforce.")

![Screens of every flow in the old panel, grouped into dialing, pop-out, messaging, search and settings](/case-studies/dialpad-cti/audit-1.png "The audit. Every flow in the old panel, mapped screen by screen.")

## Approach

Rather than redesign the panel on its own terms, I made it the Dialpad app, scaled down: the same navigation, names and call controls. Reps would have nothing new to learn.

Then I moved logging into the call itself, so the record is done when the call ends.

I tested it in 4 rounds with 15 sales reps and 10 support reps, refining it after each.

## Solution

### The same app, in the CRM

Home, calls, messages and contact centers sit where they are in the Dialpad app, and the panel looks and works the same in every CRM. An incoming call takes the top of the panel.

![The new Dialpad panel docked in Salesforce, with an incoming call at the top and the same home screen as the Dialpad app](/case-studies/dialpad-cti/cti-incoming-call.png "The new panel. An incoming call at the top, the familiar home screen below.")

### Logging during the call

Case, subject and notes sit right under the call controls, so reps log as they talk. Mute, hold, transfer and record got bigger targets, so they're quick to hit and hard to miss. The Salesforce record is one tap away, and transcripts, Playbooks and live coaching bring Dialpad's AI into the CRM.

![An active call in the panel, with fields to pick a Salesforce case and subject and write notes, and tabs for transcript and playbook](/case-studies/dialpad-cti/cti-log-call.png "Logging during a call. The case, subject and notes are filled in before hanging up.")

### One field to dial

One search field takes a name or a number, and reps choose which line to call from.

![The panel's dial pad, with a single field for a name or number and a choice of caller ID](/case-studies/dialpad-cti/cti-numpad.png "The dial pad. One field for names and numbers.")

## System

I specified every screen down to the field: what fills itself in, what's required, and what carries over from the call. Engineering built it as shared components, so the panel stays the same across CRMs and as features are added.

![Annotated design of the call logging form, with a note on each field explaining its rule](/case-studies/dialpad-cti/cti-sf-1.png "The logging spec. Each field with its rule.")

## Impact

Matching the app got reps to use it, and logging during the call made them faster.

- **Adoption:** from 40% to 76% of reps
- **Speed:** average call handling time fell by 22%
- **Testing:** task success in usability tests rose by 31%

## Next

Bring more of Dialpad's AI into the panel, like follow-ups written for you and a live read on how the call is going.
