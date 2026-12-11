---
title: Cut time to transfer a call by 21%
summary: The call bar holds every control for a live call, but they all looked equally important, so agents hunted for the one they needed and sometimes hit the wrong one. I ordered it by how often and how risky each action is.
company: Dialpad
year: 2025
team: Sole designer, with 1 PM and 1 engineer
outcomes:
  - value: "−21%"
    label: time to transfer or add someone to a call
  - value: "−28%"
    label: misclicks on key controls, in beta
  - value: "+17%"
    label: transfers and added participants, in beta
  - value: "+15%"
    label: use of record and device switch
---

<!--
  Order: each section answers the question the one before it raises.
  Context: what is this? -> Problem: what was wrong? -> Root cause: why?
  -> Approach: what was the idea? -> Solution: what did you make?
  -> System: will it last? -> Impact: did it work? -> Next.
-->

## Context

Dialpad is a calling, messaging and contact center app used by more than 30,000 businesses.

On every call, a bar at the bottom of the app holds the controls: mute, hold, transfer, record, the keypad and ending the call. Agents use it all day, often while talking to a customer.

## Problem

Every control had the same weight, so the important ones were hard to find. Some had labels and some didn't, and one just said "On". Ending the call was an unlabeled red circle next to voicemail drop. Controls sat close together, so agents hit the wrong one, and it wasn't always clear whether a call was on hold or being recorded.

![The old call bar, a row of similar icons with Record, AI and voicemail drop next to a red end call button](/case-studies/dialpad-call-bar/call-bar-before.jpg "Before. Every control the same weight, and End call an unlabeled red circle.")

## Root cause

I listed every control, label, icon and state in the bar, and mapped the flows it serves: taking and making calls, transferring, adding someone, switching devices, recording and hanging up, plus what goes wrong, like a failed transfer or a missing headset. Three things stood out:

1. **No order.** A control used on every call looked the same as one used once a month.
2. **Icons without words.** Agents had to recognize each icon, and some, like AI, were ambiguous.
3. **States you couldn't see.** Hold, recording and muted looked too much like their off states.

So the bar didn't need more controls, it needed an order.

## Approach

I ranked every action by how often it's used and how risky it is. Frequent actions come first and always carry a label. Rare ones move into More. Ending the call stands apart, so it's never hit by mistake.

Then I designed every state the bar can be in, so agents always know what's happening on the call.

## Solution

### An order you can scan

Controls are grouped and labeled, in the same order on every call. End call is a red labeled button, set apart from the rest.

![The new call bar with labeled controls, AI, mute, hold, transfer, record, keypad, park, add and share, and a separate red End button](/case-studies/dialpad-call-bar/call-bar-after.png "After. Labeled controls in a fixed order, and End set apart.")

### Every state, visible

Ringing, on a call, on hold, transferring, recording and muted each look different. The bar shows who's speaking, and actions that can't be undone, like ending the call or removing someone, ask first.

![Four versions of the call bar, showing no one speaking, the agent speaking, the caller speaking and both speaking](/case-studies/dialpad-call-bar/call-bar-mic-wave.png "Who's speaking, shown on the bar.")

### Fits any window

As the window narrows, the least used controls fold into More, from right to left. A compact version fits small windows, and a light version fits light themes.

![Call bar layouts from wide to narrow, a compact version and a light version](/case-studies/dialpad-call-bar/call-bar-variants.png "From wide to narrow. Rare controls fold into More first.")

### Every language

I tested the labels in German, Spanish, French and Japanese, where words run longer or shorter, so the bar holds its shape in every language.

![The call bar and its menus in German](/case-studies/dialpad-call-bar/callbar-de.png "In German, where labels run longest.")

### Keyboard and contrast

Every control meets WCAG AA contrast, shows a clear focus ring, and follows a logical tab order, with shortcuts for agents who live on the keyboard.

## System

I handed over a table of every state, the rules for what folds into More and when, and specs engineering could build from directly. We checked keyboard navigation and screen reader labels together before release.

## Impact

Tested with prototypes first, then in beta:

- **Speed:** time to transfer or add someone fell by 21%
- **Errors:** misclicks on key controls fell by 28%
- **Use:** transfers and added participants rose by 17%, and record and device switch by 15%

## Beyond design

- Built a Figma plugin that flags accessibility and low-vision issues while you design

## Next

Bring the same order to video calls, and presets by role for admins and supervisors.
