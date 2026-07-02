# Workshop 05: Conceptual System Architecture

## Objective

Define the highest-level architecture of the platform before implementation exists.

This is not technical architecture.

This is product architecture: how the product is divided into independent responsibilities that can remain understandable and maintainable over time.

The architecture must protect the product truth:

> The platform helps visitors confidently understand and choose a real venue experience before reservation becomes a decision.

## Architectural Principle

The architecture should not be organized around reservation.

It should be organized around trust:

1. The business presents the venue truthfully.
2. The visitor understands the venue meaningfully.
3. The visitor forms confidence and preference.
4. Reservation preserves that chosen context.
5. Operations protect the promise made to the guest.

## Proposed System Modules

### 1. Public Experience

Purpose:

Owns the visitor-facing journey of discovering, entering, exploring, deciding, and reserving.

Why it exists:

This is where the product either succeeds or fails for the visitor. It must help the visitor build confidence, not merely browse content.

Owns:

- visitor journey logic
- venue exploration flow
- presentation of spaces and scenes
- visitor decision moments
- transition from exploration to reservation
- fast path for high-intent visitors

Must never own:

- venue truth source
- media ownership
- reservation rules
- availability decisions
- business staff operations
- administrative control

Depends on:

- Venue Presentation
- Reservation
- Availability
- Media

May be depended on by:

- no core business module

Challenge:

Could this be merged with Venue Presentation?

No. Venue Presentation owns what the business presents. Public Experience owns how the visitor experiences it. Merging them would mix business truth with visitor psychology.

MVP status:

Core MVP.

### 2. Venue Presentation

Purpose:

Owns the structured representation of a venue: spaces, scenes, navigation points, table context, and published venue story.

Why it exists:

This is the product's central business object. Without it, the platform becomes either a media gallery or a reservation system.

Owns:

- venue presentation structure
- spaces
- scenes
- navigation points
- published/unpublished presentation state
- presentation truthfulness
- relationship between venue story and reservable context

Must never own:

- visitor-specific behavior
- reservation lifecycle
- availability calculations
- staff permissions
- guest communication
- raw media storage meaning beyond usage

Depends on:

- Business Management
- Media

May be depended on by:

- Public Experience
- Reservation
- Availability
- Business Operations

Challenge:

Could this be called Experience?

No. Experience is the visitor outcome. Venue Presentation is the business-owned structure that makes the outcome possible.

MVP status:

Core MVP.

### 3. Reservation

Purpose:

Owns the act of requesting, confirming, changing, cancelling, or completing a visit.

Why it exists:

Reservation converts visitor confidence into a real business commitment.

Owns:

- reservation lifecycle
- party size and time intent
- reservation status
- reservation context
- distinction between confirmed promise and preference
- manual reservations created by staff

Must never own:

- how visitors explore the venue
- how scenes are connected
- raw availability truth
- media or venue presentation editing
- staff role definitions

Depends on:

- Venue Presentation
- Availability
- Business Management
- Guest Context

May be depended on by:

- Public Experience
- Business Operations
- Guest Communication

Challenge:

Could Reservation be the central module?

No. That would collapse the product into a booking system. Reservation is important, but it is downstream from venue confidence.

MVP status:

Core MVP.

### 4. Availability and Operations

Purpose:

Owns what the restaurant can realistically offer at a given time and why.

Why it exists:

Availability is operational truth, not just empty seats. It must protect the business from making promises it cannot fulfill.

Owns:

- availability meaning
- operational blocks
- real service constraints
- space/table/service capacity context
- temporary restrictions
- changes caused by weather, events, staff, pacing, or maintenance

Must never own:

- visitor exploration
- media
- venue storytelling
- reservation emotional context
- business identity

Depends on:

- Venue Presentation
- Business Management

May be depended on by:

- Reservation
- Public Experience
- Business Operations

Challenge:

Should Availability and Operations be split?

Not for MVP. Availability without operational reasons becomes abstract. Operations without availability becomes scattered restaurant control. Keep them together until complexity proves otherwise.

MVP status:

Core MVP.

### 5. Business Management

Purpose:

Owns the business, venues, staff responsibility, and authority to manage the restaurant's presence.

Why it exists:

The platform needs an accountable business owner for venue truth, staff actions, and operational promises.

Owns:

- business identity
- venue ownership
- staff membership
- staff responsibility
- business-level settings and status
- authority to publish or change venue content

Must never own:

- visitor journey
- scene navigation design
- reservation decision flow
- media-specific meaning
- operational availability calculations

Depends on:

- none at the product level

May be depended on by:

- Venue Presentation
- Reservation
- Availability and Operations
- Media
- Guest Communication
- Platform Administration

Challenge:

Could this be delayed?

No. Even simple MVPs need clear ownership. The business is accountable for truth.

MVP status:

Core MVP, simplified.

### 6. Media

Purpose:

Owns the business meaning of media assets used to represent venues truthfully.

Why it exists:

Scenes require truthful source material. Media can become outdated, replaced, reused, or retired.

Owns:

- media assets
- media ownership
- truthfulness status
- usage by scenes
- replacement or retirement meaning

Must never own:

- scene meaning
- navigation
- reservation logic
- availability
- visitor journey

Depends on:

- Business Management

May be depended on by:

- Venue Presentation
- Public Experience

Challenge:

Could Media be hidden inside Venue Presentation?

For the smallest prototype, maybe. But product trust depends on media being current, owned, and replaceable. Keep Media conceptually separate, but simple.

MVP status:

Core MVP, simple.

### 7. Guest Context

Purpose:

Owns the meaning of what the visitor expects, prefers, or requests as part of a reservation.

Why it exists:

The product differentiates itself by carrying visitor meaning from exploration into reservation and staff operations.

Owns:

- guest expectations
- preference vs promise distinction
- occasion context when relevant
- guest notes with business meaning
- selected atmosphere or space intent

Must never own:

- reservation status
- availability
- staff workflow
- venue structure
- media

Depends on:

- Public Experience
- Venue Presentation

May be depended on by:

- Reservation
- Business Operations
- Guest Communication

Challenge:

Could this be part of Reservation?

For MVP, it may live close to Reservation. Conceptually, it deserves separation because it protects the product difference: reservation with meaning, not only booking details.

MVP status:

Core MVP, lightweight.

### 8. Guest Communication

Purpose:

Owns communication meaning between the restaurant and the guest before or after reservation.

Why it exists:

Guests may need reassurance, changes, confirmations, or updates when reality changes.

Owns:

- guest-facing reservation messages
- change explanations
- expectation clarification
- operational updates to guests

Must never own:

- reservation truth
- availability truth
- venue presentation structure
- staff ownership

Depends on:

- Reservation
- Guest Context
- Availability and Operations
- Business Management

May be depended on by:

- Public Experience
- Business Operations

Challenge:

Is this MVP core?

Only minimally. Confirmation and essential updates matter, but broad communication workflows can wait.

MVP status:

Core MVP as minimal communication. Future Expansion for richer communication.

### 9. Platform Administration

Purpose:

Owns platform-level oversight that is not specific to one business's daily operation.

Why it exists:

The platform may need to support onboarding review, quality control, policy enforcement, or support.

Owns:

- platform oversight
- business activation/deactivation
- quality review policies
- support intervention
- platform-level safety controls

Must never own:

- restaurant's venue truth
- visitor journey design
- reservation business meaning
- day-to-day staff decisions

Depends on:

- Business Management
- Venue Presentation
- Reservation where support requires context

May be depended on by:

- no core product module

Challenge:

Is this MVP core?

Not as a full module. Some administrative responsibility may exist, but it should not shape the product architecture too early.

MVP status:

Future Expansion, with minimal platform oversight if needed.

### 10. Identity and Access

Purpose:

Owns who can act on behalf of a business and what authority they have.

Why it exists:

Staff actions affect truth, availability, and guest promises.

Owns:

- actor identity
- access responsibility
- authority boundaries
- staff access to business-owned actions

Must never own:

- business rules of reservations
- venue presentation meaning
- availability meaning
- guest psychology

Depends on:

- Business Management

May be depended on by:

- Venue Presentation
- Reservation
- Availability and Operations
- Media
- Platform Administration

Challenge:

Should it be a product module?

It is a supporting product responsibility, not a differentiating product module. Keep conceptually separate but simple.

MVP status:

Core support responsibility, minimal.

## Modules Rejected or Merged

### Authentication

Decision:

Merge into Identity and Access as a supporting responsibility.

Reason:

Authentication is not a product domain. Authority and responsibility matter more at this architecture level.

### Notifications

Decision:

Merge into Guest Communication for product architecture.

Reason:

The product meaning is not sending notifications. The meaning is communicating guest-facing reservation and expectation changes.

### Administration

Decision:

Keep as Platform Administration, but not core MVP unless needed for operational control.

Reason:

Administration can grow into a large module too early. MVP should not be shaped around platform staff before restaurant and visitor value are proven.

### Venue Management

Decision:

Split into Venue Presentation and Business Management.

Reason:

"Venue Management" is too broad. It mixes business ownership, venue story, scenes, media, staff responsibility, and operational updates.

### Public Experience and Reservation

Decision:

Keep separate.

Reason:

Public Experience helps the visitor decide. Reservation confirms a commitment. If merged, reservation can dominate the product.

## Responsibility Boundaries

### Should Reservation know how navigation works?

No.

Reservation may know the chosen context, such as selected space, table, or preference. It should not know how the visitor moved through scenes.

Reason:

Navigation belongs to Venue Presentation and Public Experience. Reservation only needs the outcome relevant to the commitment.

### Should Media know anything about reservations?

No.

Media represents venue truth. It should not know whether a scene leads to a reservation.

Reason:

Media must remain reusable, replaceable, and truthful independent of booking outcomes.

### Should Venue Presentation know guest psychology?

Partially, but carefully.

Venue Presentation should organize spaces and scenes around visitor understanding. It should not own personalized visitor behavior or persuasion logic.

Reason:

The business owns what is presented. Public Experience owns how visitors move through it.

### Should Availability know about scenes?

Only indirectly through Reservable Options.

Availability should know what can be offered, not how it is visually presented.

Reason:

A space or table may appear in scenes even when unavailable. Presentation and operational availability must remain separate to avoid hiding venue truth.

### Should Public Experience know business operations?

No.

Public Experience may show what is available or unavailable, but it should not own why staff blocked a table or how operations are managed.

Reason:

Visitor experience should consume operational truth without becoming the source of it.

### Should Business Management know guest psychology?

No.

Business Management owns who the business is and who may act for it. Guest psychology belongs to Public Experience and product design.

Reason:

Ownership and authority should remain stable even as experience design evolves.

### Should Guest Context know availability?

No.

Guest Context describes what the visitor expects or prefers. Availability determines whether the business can fulfill it.

Reason:

Preference and possibility are different business concepts.

## Information Flow

### Visitor Discovery Flow

Visitor

↓

Public Experience

↓

Venue Presentation

↓

Spaces, Scenes, Navigation Points, Media

↓

Visitor confidence or rejection

Business meaning:

The visitor uses the venue presentation to decide whether the place fits the occasion.

### Visitor Reservation Flow

Visitor finds a space or option that feels right

↓

Public Experience captures selected context

↓

Guest Context records preference or expectation

↓

Reservation requests commitment

↓

Availability and Operations verifies what can be offered

↓

Reservation is confirmed, adjusted, or rejected

↓

Guest Communication confirms the promise

Business meaning:

Reservation should preserve the visitor's chosen context without creating false promises.

### Restaurant Setup Flow

Business defines venue promise

↓

Business Management establishes ownership and staff responsibility

↓

Venue Presentation defines spaces and scenes

↓

Media supports truthful representation

↓

Availability and Operations defines what can be offered

↓

Venue Presentation is published

Business meaning:

The business creates a truthful venue experience before guests reserve.

### Daily Operations Flow

Staff Member

↓

Business Management confirms authority

↓

Availability and Operations updates real capacity or blocks

↓

Reservation reflects current operational truth

↓

Guest Communication handles affected guests

Business meaning:

The platform protects trust when restaurant reality changes.

### Venue Update Flow

Venue changes

↓

Staff updates Venue Presentation, Spaces, Scenes, or Media

↓

Availability and Operations updates affected reservable options

↓

Public Experience reflects current truth

↓

Reservations or guests are informed if expectations are affected

Business meaning:

The digital venue should remain aligned with physical reality.

## Future Growth

### Multiple Venues

Supported by:

- Business Management owning multiple Venues
- each Venue having its own Venue Presentation
- Reservations belonging to a Venue
- Availability scoped to what a Venue can offer

Core architecture does not change.

### Hotels

Supported by:

- Venue as physical place
- Spaces as lobby, rooms, suites, spa, restaurant, rooftop, event spaces
- Reservable Options expanding beyond tables
- Guest Context carrying stay-related expectations

Core architecture does not change.

### Cafes

Supported by:

- simpler Venue Presentation
- fewer Spaces
- lightweight Reservation or no reservation in some cases
- Public Experience still focused on atmosphere and confidence

Core architecture does not change.

### Wineries

Supported by:

- Spaces as tasting room, vineyard, cellar, terrace
- Reservable Options as tasting sessions, tours, private areas
- Media and scenes carrying spatial atmosphere

Core architecture does not change.

### Event Venues

Supported by:

- Spaces as halls, stages, ceremony areas, outdoor areas
- Reservable Options as event packages or spaces
- Availability and Operations handling blocks, events, and capacity

Core architecture does not change.

### 360 Scenes and Panoramic Media

Supported by:

- Media owning asset meaning
- Scene owning visitor-facing perspective
- Venue Presentation organizing scenes and navigation

Core architecture does not change.

### AI Recommendations

Supported later by:

- Public Experience understanding visitor intent
- Venue Presentation exposing meaningful spaces and scene context
- Guest Context capturing preferences

Core architecture does not change if recommendations remain advisory and do not own reservation or availability truth.

### Mobile Application

Supported by:

- Public Experience remaining separate from domain ownership
- core modules owning product responsibilities independent of channel

Core architecture does not change.

## MVP Simplification

Question:

> What can be removed without damaging the product vision?

### Remove Full Platform Administration From MVP

Keep only minimal oversight if needed.

Reason:

Visitor confidence and restaurant value can be proven without a large platform-admin domain.

### Keep Guest Communication Minimal

MVP needs confirmation and essential change communication only.

Reason:

Rich guest messaging can grow later. The first product must prove venue confidence and contextual reservation.

### Keep Identity and Access Minimal

MVP needs clear staff authority, not complex role systems.

Reason:

Business ownership matters, but role complexity can wait.

### Keep Media Simple

MVP needs truthful media assets supporting scenes, not advanced asset operations.

Reason:

The first question is whether venue presentation creates confidence.

### Keep Availability and Operations Together

Do not split availability, blocks, capacity, and operational exceptions too early.

Reason:

They are one restaurant concern in MVP: what can we honestly offer now?

### Keep Table Detail Optional

Do not require every venue to model every table.

Reason:

The product should start with meaningful spaces and only use table detail where it affects guest choice or operational promises.

## Simplified MVP Architecture

The smallest architecture that still protects the product vision:

1. Business Management
2. Venue Presentation
3. Media
4. Public Experience
5. Availability and Operations
6. Reservation
7. Guest Context

Supporting responsibilities:

- minimal Identity and Access
- minimal Guest Communication
- minimal Platform Administration if operationally required

This keeps the architecture product-first without pretending the MVP needs every future module.

## Architectural Risks

### Risk 1: Reservation Becomes the Center

Problem:

The system could drift into a standard booking product if Reservation starts owning visitor context, venue choice, or public experience.

Mitigation:

Keep Reservation downstream from Public Experience and Venue Presentation. Reservation should preserve chosen context, not create the experience.

### Risk 2: Venue Presentation Becomes a Media Gallery

Problem:

If Venue Presentation only organizes images, the product loses spatial meaning and decision value.

Mitigation:

Scenes and spaces must answer visitor questions: where am I, what does this feel like, does it fit my occasion?

### Risk 3: Public Experience Knows Too Much

Problem:

Public Experience could start owning availability, reservation rules, or business operations because it presents them to visitors.

Mitigation:

Public Experience should consume product truth from other modules and focus on visitor decision flow.

### Risk 4: Availability Becomes Too Abstract

Problem:

Availability could become detached from real restaurant operations.

Mitigation:

Keep Availability connected to Operational Blocks and staff-managed business reasons.

### Risk 5: Media Becomes Coupled to Scenes Too Tightly

Problem:

If media cannot be replaced or retired independently, outdated content may damage trust.

Mitigation:

Media owns asset truthfulness. Scenes own visitor-facing meaning.

### Risk 6: Guest Expectations Become Unstructured Notes

Problem:

If guest expectations are only free text, the product loses context and staff cannot reliably act on them.

Mitigation:

Guest Context should preserve meaningful expectation categories while staying lightweight.

### Risk 7: Over-Specific Promises Damage Trust

Problem:

Guests may believe every visual table or space is guaranteed.

Mitigation:

Reservation and Guest Context must distinguish confirmed commitments, preferences, and illustrative presentation.

### Risk 8: Module Boundaries Become Too Fine Too Early

Problem:

Too many conceptual modules can slow MVP thinking and create artificial separation.

Mitigation:

Treat the simplified MVP architecture as the starting point. Split modules only when product responsibility becomes genuinely distinct.

### Risk 9: Future Venue Types Force Rework

Problem:

If architecture is restaurant-specific, hotels, wineries, cafes, and event venues may require redesign.

Mitigation:

Keep Venue, Space, Scene, Reservable Option, Availability, and Reservation generic enough to describe physical experiences beyond restaurants.

### Risk 10: Business Operations and Visitor Trust Drift Apart

Problem:

The restaurant may update operational truth without updating the guest-facing presentation, or vice versa.

Mitigation:

Venue Presentation and Availability should remain separate but connected through Reservable Options and change flows.

## Architectural Review

### What Was Removed

Removed as standalone MVP modules:

- full Administration
- standalone Notifications
- standalone Authentication
- analytics
- AI recommendations
- advanced guest profiles
- advanced content management

Reason:

They may matter later, but they do not define the smallest product capable of proving visitor confidence and restaurant value.

### What Was Kept

Kept as core:

- Venue Presentation
- Public Experience
- Reservation
- Availability and Operations
- Business Management
- Media
- Guest Context

Reason:

Removing any of these damages the central loop:

> business presents truth, visitor builds confidence, reservation preserves context, operations protect the promise.

### Main Architectural Trade-Off

The biggest trade-off is separating Venue Presentation from Public Experience.

Keeping them separate adds conceptual structure.

But merging them would blur two different responsibilities:

- what the business truthfully presents
- how the visitor experiences and decides

The separation is justified because the product's defensibility depends on both.

## Final Conceptual Architecture

The platform should be organized around the confidence loop:

Business Management

↓

Venue Presentation + Media

↓

Public Experience

↓

Guest Context

↓

Reservation

↓

Availability and Operations

↓

Guest Communication when needed

This architecture keeps reservation important but not central.

It keeps venue presentation central without turning it into a media gallery.

It allows future venue types without changing the core product logic.

It gives future technical architecture a clear blueprint while remaining independent of any specific implementation.

The simplest architecture capable of delivering the product vision.
