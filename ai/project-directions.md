# Project Directions

This file records the current product direction split.

## Main Product

The `/` route is the main restaurant MVP experience.

It must prioritize the Stumari summer terrace walkthrough and reservation intent.

The current MVP milestone is terrace-only. Restaurant interior is intentionally out of scope until approved separately.

The main product principle remains:

Reservation is the consequence of confidence, not the starting point.

Restaurant work should stay scene-first:

- visitor sees the restaurant
- visitor approaches the terrace
- visitor moves along the terrace step by step
- visitor inspects each table personally
- visitor chooses a meaningful table or context
- reservation intent comes after confidence is built

## Apartment Demo

The `/apartment-demo` route is an experimental sandbox.

It may be used to test scene mechanics, panoramas, hotspot behavior, transitions, and interaction ideas.

It is not the main product and must not control restaurant MVP priorities.

Apartment-specific data, UI behavior, or experiments must remain isolated from the restaurant experience unless they clearly improve the restaurant product.

## Scene Engine Direction

Shared scene concepts may exist when they are genuinely reusable:

- scene id
- image path
- title
- hotspot
- hotspot position
- transition target
- optional selected context
- optional scene mode

Shared types must stay product-neutral.

Do not move failed or experimental apartment interaction patterns into the restaurant MVP by default.

## Current Priority

Move the restaurant MVP forward independently from the apartment sandbox.

Use apartment experiments only as learning material when they serve the restaurant product vision.
