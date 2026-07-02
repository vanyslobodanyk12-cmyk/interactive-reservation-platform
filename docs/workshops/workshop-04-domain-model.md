# Workshop 04: Conceptual Domain Model

## Objective

Define the business domain model of the product.

This is not a database model.

This is not an API design.

This is not a class diagram.

It is a conceptual model of the business: the real-world things, relationships, ownership, and rules required to deliver the product vision.

The product vision is:

> Help visitors confidently understand and choose a real venue experience before reservation becomes a decision.

## Modeling Principle

Every concept must earn its place.

An entity belongs in the domain only if removing it would damage the product's ability to:

- present a real venue truthfully
- help visitors understand atmosphere, space, and fit
- connect reservation to chosen experience
- help restaurants manage real operational promises
- preserve trust between digital expectation and physical reality

## Core Domain Entities

### 1. Business

Purpose:

Represents the organization that owns, operates, or manages venues.

Why it exists:

The platform serves businesses, not anonymous venues. A restaurant needs ownership, staff responsibility, publication control, and business context.

Why it belongs in the core domain:

The product promise to visitors depends on a business keeping venue information truthful and current.

Why it cannot be removed:

Without Business, there is no accountable owner for venues, media, staff actions, reservations, or operational changes.

Challenge:

Could Venue alone be enough?

No. A venue is the place. A business is the accountable operator. They may be the same in simple cases, but conceptually they are different.

MVP classification:

Core MVP.

### 2. Venue

Purpose:

Represents a real physical place that visitors may experience before arriving.

Why it exists:

The venue is the central object of the product. Everything else exists to help visitors understand this physical place.

Why it belongs in the core domain:

The product is venue-first. The platform cannot exist without a venue.

Why it cannot be removed:

Without Venue, the product collapses into generic reservations, media, or business listings.

Challenge:

Could Venue be replaced by Restaurant?

No. Restaurants are the first market, but the domain must support the broader idea of physical spaces.

MVP classification:

Core MVP.

### 3. Venue Presentation

Purpose:

Represents the structured digital presentation of a venue intended to help visitors understand it before arrival.

Why it exists:

The product is not just storing venue facts. It creates a coherent guest-facing experience from scenes, spaces, movement, media, and reservation context.

Why it belongs in the core domain:

This is the product's central value: the restaurant presents desire, atmosphere, and trust before reservation.

Why it cannot be removed:

Without Venue Presentation, the product becomes a collection of disconnected media, tables, and booking functions.

Challenge:

Could this be called Experience?

Maybe, but "Experience" is ambiguous. It can mean the visitor's emotional result, a digital journey, or the real-world visit. "Venue Presentation" is clearer as a business object.

MVP classification:

Core MVP.

### 4. Space

Purpose:

Represents a meaningful physical part of a venue that affects visitor choice.

Examples:

- entrance
- main hall
- terrace
- private room
- bar area
- upstairs
- window area

Why it exists:

Visitors do not choose only a venue. They often choose the type of experience inside the venue: quiet, lively, private, scenic, casual, premium.

Why it belongs in the core domain:

Spaces are how the venue becomes understandable. They turn a physical place into meaningful choices.

Why it cannot be removed:

Without Space, scenes and reservations lose context. The product becomes either a photo gallery or table inventory.

Challenge:

Could spaces be replaced by tables?

No. Tables are too granular and operational. Visitors first need atmosphere and orientation.

MVP classification:

Core MVP.

### 5. Scene

Purpose:

Represents a visitor-facing view or moment within the venue presentation.

Why it exists:

Visitors need to feel oriented and understand the venue through real visual moments: entrance, main hall, terrace, private room, or a meaningful table area.

Why it belongs in the core domain:

Scenes are how the visitor experiences the venue before arrival.

Why it cannot be removed:

Without Scene, the product cannot deliver the "experience before arrival" promise. It becomes static descriptive content.

Challenge:

Could scenes be replaced by media assets?

No. A media asset is raw material. A scene has business meaning: where the visitor is, what they are meant to understand, and how it fits the venue journey.

MVP classification:

Core MVP.

### 6. Navigation Point

Purpose:

Represents a meaningful way for a visitor to move from one scene or space to another.

Examples:

- Enter
- Terrace
- Main Hall
- Upstairs
- Back to Entrance

Why it exists:

The product should feel like entering and moving through a venue, not browsing a website or floor plan.

Why it belongs in the core domain:

Navigation Points create spatial understanding and preserve the natural journey.

Why it cannot be removed:

Without Navigation Points, scenes become disconnected and the visitor loses the feeling of walking through the venue.

Challenge:

Could navigation be hidden inside Scene?

For very small MVPs, maybe. But conceptually, movement is distinct from the place being viewed. The visitor journey depends on this distinction.

MVP classification:

Core MVP, but keep simple.

### 7. Reservable Option

Purpose:

Represents what a visitor may reserve or request inside a venue.

Examples:

- a specific table
- a preferred area
- a space such as terrace or private room
- a general reservation with no specific table promise

Why it exists:

Workshop 03 exposed a trust risk: the product must distinguish what is guaranteed, preferred, illustrative, or only contextual.

Why it belongs in the core domain:

Reservation must preserve the visitor's chosen context without overpromising.

Why it cannot be removed:

Without Reservable Option, the model forces every reservation into either a specific table or generic booking. That is too rigid and risks broken promises.

Challenge:

Why not just Table?

Because many restaurants cannot or should not guarantee exact tables. The product needs to support reservation by meaningful experience, not only inventory.

MVP classification:

Core MVP.

### 8. Table

Purpose:

Represents a physical seating unit when table-level choice matters to the visitor or restaurant.

Why it exists:

Some visitor decisions depend on table qualities: window, privacy, terrace, group suitability, or central energy.

Why it belongs in the core domain:

Tables are important only when they carry experience meaning or reservation implications.

Why it cannot be removed:

It can be removed from the simplest venue presentation, but not from the broader restaurant reservation domain. The product must eventually support table-level context.

Challenge:

Is Table core MVP?

Only partially. The MVP should not require every restaurant to model every table. Tables should be used where they affect guest choice or operational promises.

MVP classification:

Core MVP as optional detail inside Reservable Option. Not mandatory for every venue.

### 9. Availability

Purpose:

Represents whether a venue, space, table, or reservable option can realistically be offered at a given time.

Why it exists:

Availability is not just empty seats. It reflects real service capacity, staff, weather, events, pacing, and operational truth.

Why it belongs in the core domain:

The platform must not create promises the restaurant cannot deliver.

Why it cannot be removed:

Without Availability, reservation cannot be trustworthy or operationally useful.

Challenge:

Could availability be part of Reservation?

No. Availability exists before a reservation and shapes whether reservation is possible.

MVP classification:

Core MVP.

### 10. Reservation

Purpose:

Represents a guest's request or confirmed commitment to visit a venue at a time, with relevant context.

Why it exists:

Reservation is the final step after the visitor has formed confidence and preference.

Why it belongs in the core domain:

Even though reservation is not the product identity, it completes the journey and converts confidence into business value.

Why it cannot be removed:

Without Reservation, the product may inspire visitors but cannot directly support the restaurant's operational outcome.

Challenge:

Could MVP launch without reservations?

Possibly, as a pure venue presentation experiment. But the stated journey ends with reservation completion, so Reservation belongs in MVP discovery.

MVP classification:

Core MVP.

### 11. Visitor

Purpose:

Represents the person exploring a venue and potentially making a reservation.

Why it exists:

The visitor is the psychological center of the product. Their uncertainty, trust, and decision confidence define success.

Why it belongs in the core domain:

The product must understand visitor intent enough to support reservation, communication, and expectation context.

Why it cannot be removed:

As an actor, Visitor cannot be removed. As a persistent profile, it may not be required for MVP.

Challenge:

Should Visitor be a core entity or just an actor?

For MVP, Visitor should be treated primarily as an actor. A persistent visitor profile is future expansion unless needed for reservation or communication.

MVP classification:

Core MVP as an actor. Persistent visitor account is Future Expansion.

### 12. Staff Member

Purpose:

Represents a person working for the business who manages venue presentation, availability, reservations, or guest communication.

Why it exists:

Restaurant operations depend on owners, managers, hostesses, and staff making changes and handling exceptions.

Why it belongs in the core domain:

Trust depends on accountable staff actions: publishing, blocking, updating, responding, and changing availability.

Why it cannot be removed:

Without Staff Member, there is no business-side responsibility for keeping the venue accurate and reservations manageable.

Challenge:

Could Staff Member be future-only?

If one owner manages everything manually in MVP, roles can be simple. But the concept of staff ownership is core to restaurant operations.

MVP classification:

Core MVP, simplified.

### 13. Media Asset

Purpose:

Represents raw visual or descriptive material used to present a venue.

Examples:

- photos
- videos
- panoramic media
- floor references
- other venue representation material

Why it exists:

Scenes require truthful source material.

Why it belongs in the core domain:

The venue presentation depends on media that accurately represents reality.

Why it cannot be removed:

Without Media Asset, scenes have no substance.

Challenge:

Could media be hidden inside Scene?

Conceptually, no. A media asset may support multiple scenes, be replaced, become outdated, or need ownership and truthfulness review.

MVP classification:

Core MVP.

### 14. Guest Expectation

Purpose:

Represents what the visitor believes or requests about the experience they are choosing.

Examples:

- quiet
- private
- terrace
- window view
- family-friendly
- business-appropriate
- special occasion
- preferred area

Why it exists:

Workshops 01-03 repeatedly show that the product's value is confidence and expectation-setting, not only booking.

Why it belongs in the core domain:

Reservations should carry context so staff understand what the guest expects.

Why it cannot be removed:

Without Guest Expectation, the product loses one of its main differences from traditional reservation systems.

Challenge:

Could this just be a note?

No. Notes are unstructured memory. Guest Expectation is the business meaning behind the reservation.

MVP classification:

Core MVP, lightweight.

### 15. Operational Block

Purpose:

Represents a temporary or planned restriction that prevents a venue, space, table, or reservable option from being offered.

Examples:

- VIP hold
- maintenance
- staff shortage
- weather risk
- private event
- broken table
- operational buffer

Why it exists:

Restaurant reality changes. The product must protect trust when something cannot be offered.

Why it belongs in the core domain:

Availability must reflect real operational conditions, not theoretical capacity.

Why it cannot be removed:

Without Operational Block, staff cannot clearly explain why availability changed or prevent accidental promises.

Challenge:

Could this be part of Availability?

It influences Availability, but it has its own business meaning: why something is unavailable and who made that decision.

MVP classification:

Core MVP, simple.

## Concepts Rejected or Merged

### Experience

Decision:

Do not treat Experience as a core entity in MVP.

Reason:

Experience is the visitor's psychological result and the product philosophy. It is not necessarily a separate business object.

Use:

Represent it through Venue Presentation, Space, Scene, Navigation Point, Reservable Option, and Guest Expectation.

Classification:

Experimental as a named entity. Core as a product outcome.

### Area

Decision:

Merge Area into Space for MVP.

Reason:

Area and Space are too close conceptually. The difference may become useful later, but early separation adds complexity.

Use:

Use Space broadly enough to describe main hall, terrace, quiet corner, window area, or private room.

Classification:

Future Expansion if the product needs more granular spatial modeling.

### Navigation Path

Decision:

Do not introduce as separate from Navigation Point in MVP.

Reason:

The product needs simple meaningful movement first. Complex path modeling is premature.

Classification:

Future Expansion.

### Layout

Decision:

Do not make Layout a core MVP entity.

Reason:

The business needs to reflect real venue changes, but a separate Layout concept may become technical or operationally heavy too early.

Use:

Represent current venue meaning through Spaces, Scenes, Tables, Reservable Options, Availability, and Operational Blocks.

Classification:

Future Expansion.

### Occasion

Decision:

Do not make Occasion a core entity yet.

Reason:

Occasion matters psychologically, but the product can capture it as Guest Expectation without creating a separate concept.

Classification:

Future Expansion.

## Relationships

### Business owns Venue

Business meaning:

The business is accountable for the venue's truthfulness, staff access, publication, and operational promises.

### Business has Staff Members

Business meaning:

Staff Members act on behalf of the Business. Their actions affect presentation, availability, reservations, and guest trust.

### Venue has Venue Presentation

Business meaning:

The venue's physical reality is translated into a visitor-facing presentation.

### Venue contains Spaces

Business meaning:

Spaces are the meaningful parts of the venue that help visitors understand atmosphere and choose fit.

### Venue Presentation uses Spaces, Scenes, Navigation Points, and Media Assets

Business meaning:

The presentation organizes venue reality into a coherent pre-visit journey.

### Space has Scenes

Business meaning:

A scene shows a space from a meaningful visitor perspective.

### Scene uses Media Assets

Business meaning:

Media provides the raw truthful representation; Scene gives it visitor-facing context.

### Scene offers Navigation Points

Business meaning:

Navigation Points let the visitor move naturally through the venue experience.

### Navigation Point leads to another Scene or Space

Business meaning:

Movement should preserve spatial understanding: entering, returning, going upstairs, moving to terrace.

### Space may contain Tables

Business meaning:

Tables belong to the physical experience of a space when they matter to guest choice or operations.

### Reservable Option refers to Venue, Space, or Table

Business meaning:

The restaurant may let visitors reserve generally, by area, or by specific table depending on what it can honestly promise.

### Availability applies to Reservable Options

Business meaning:

Availability determines what can realistically be offered at a time.

### Operational Block modifies Availability

Business meaning:

Blocks explain why something cannot be offered even if it physically exists.

### Reservation selects a Venue and may reference a Reservable Option

Business meaning:

Every reservation is for a venue. It may also carry preferred or confirmed space/table context.

### Reservation carries Guest Expectations

Business meaning:

The reservation should preserve what the visitor understood or hoped for when choosing.

### Visitor creates or participates in Reservation

Business meaning:

The visitor is the person whose future real-world experience is being planned.

### Staff Member may create, adjust, or respond to Reservation

Business meaning:

Restaurant staff must be able to support phone bookings, walk-ins, changes, and guest communication.

## Entity Lifecycle

### Business

Created when a business joins the platform.

Changes when ownership, operating details, staff, or business status changes.

Becomes inactive when the business stops using the platform.

Deletion should be rare because historical reservations and ownership context matter.

Owned by the business owner or authorized business representative.

### Venue

Created when a business adds a real physical venue.

Changes when venue identity, spaces, presentation, or operational status changes.

Becomes inactive when no longer open, no longer managed by the business, or no longer published.

Deletion should be restricted if reservations or historical guest promises exist.

Owned by the Business.

### Venue Presentation

Created when the business begins shaping the guest-facing venue experience.

Changes when scenes, spaces, navigation, media, or published story changes.

Becomes inactive when unpublished, replaced, or no longer truthful.

Deletion should be restricted when it explains past reservations or expectations.

Owned by the Business, maintained by authorized Staff Members.

### Space

Created when a part of the venue meaningfully affects guest understanding or choice.

Changes when its meaning, availability, physical layout, or visitor-facing description changes.

Becomes inactive when the space no longer exists or should no longer be presented.

Deletion should be avoided if past reservations reference it.

Owned by the Venue through the Business.

### Scene

Created when a meaningful visitor perspective is added to the venue presentation.

Changes when media, orientation, labels, or linked navigation changes.

Becomes inactive when outdated, inaccurate, unpublished, or replaced.

Deletion should be careful if it shaped existing guest expectations.

Owned by the Venue Presentation.

### Navigation Point

Created when visitors need a meaningful movement choice.

Changes when venue flow, scene sequence, or space labels change.

Becomes inactive when the movement is no longer accurate or useful.

Can usually be removed if no longer part of the published presentation.

Owned by the Venue Presentation.

### Reservable Option

Created when the restaurant decides something can be offered for reservation or request.

Changes when the restaurant changes what it can honestly promise.

Becomes inactive when no longer reservable.

Deletion should be careful when past reservations reference it.

Owned by the Venue through the Business.

### Table

Created when table-level detail matters to guest choice or operations.

Changes when moved, renamed, combined, repaired, or reclassified.

Becomes inactive when removed from service or no longer offered.

Deletion should be restricted if historical reservations reference it.

Owned by the Venue through the Business.

### Availability

Created when the restaurant defines when reservable options can be offered.

Changes with operating hours, staffing, pacing, weather, events, blocks, or capacity.

Becomes inactive when the related reservable option or time period is no longer relevant.

Deletion is less important than preserving enough history to understand past promises.

Owned by the Business, managed by authorized Staff Members.

### Reservation

Created when a visitor or staff member requests or confirms a visit.

Changes when time, party size, status, guest expectation, or assigned option changes.

Becomes inactive when completed, cancelled, expired, or no-show.

Deletion should be rare because reservations are operational history.

Owned jointly in meaning: the Visitor owns the intent; the Business owns fulfillment.

### Visitor

Created conceptually when someone explores or reserves.

Changes as they provide reservation details, expectations, or communication.

May become inactive after the reservation lifecycle ends if no ongoing relationship is needed.

Persistent deletion depends on privacy and business rules, not product philosophy.

Owned by the visitor as a person; reservation context is shared with the Business.

### Staff Member

Created when a business grants someone responsibility to act on its behalf.

Changes with role, employment, or permission changes.

Becomes inactive when no longer authorized.

Deletion should preserve historical accountability where needed.

Owned by the Business.

### Media Asset

Created when the business adds material representing the venue.

Changes when replaced, updated, retired, or marked outdated.

Becomes inactive when no longer truthful or no longer used.

Deletion should be careful if it supports historical presentation context.

Owned by the Business.

### Guest Expectation

Created when a visitor's chosen context or request becomes meaningful.

Changes when the visitor or staff clarifies the expectation.

Becomes inactive when the reservation is completed, cancelled, or no longer relevant.

Deletion should be careful because expectations explain service decisions.

Owned in meaning by the Visitor, operationally held by the Business for fulfillment.

### Operational Block

Created when staff restricts availability for a real operational reason.

Changes when reason, scope, timing, or affected options change.

Becomes inactive when the restriction ends.

Can be removed from active operations, but history may be useful for explaining changes.

Owned by the Business, created by authorized Staff Members.

## Ownership Boundaries

### Business-Owned

- Business
- Venue
- Venue Presentation
- Spaces
- Scenes
- Navigation Points
- Tables
- Reservable Options
- Availability
- Operational Blocks
- Staff Members
- Media Assets

Business meaning:

The Business is accountable for representing the venue truthfully and fulfilling promises made through the platform.

### Visitor-Owned or Visitor-Originated

- Visitor identity or contact details
- reservation intent
- guest expectations
- special requests

Business meaning:

The visitor owns their intent and personal context. The restaurant may use that context only to fulfill the visit and communicate clearly.

### Shared Meaning

- Reservation
- Guest Expectation

Business meaning:

A reservation is created from visitor intent but fulfilled by the Business. Guest Expectation belongs psychologically to the visitor but becomes operationally important to the restaurant.

### Platform-Owned

The platform owns neither the physical venue nor the restaurant's truth.

The platform owns the structure that helps businesses present venues and manage guest confidence consistently.

## Business Rules

### Venue Rules

1. A Venue must belong to a Business.
2. A Venue can exist before it is published.
3. A Venue should not be visitor-facing until its presentation is truthful enough to avoid misleading expectations.
4. A Venue may have many Spaces, but should only model spaces that matter to visitor understanding or operations.

### Venue Presentation Rules

1. A Venue Presentation belongs to one Venue.
2. A Venue Presentation can exist before publication.
3. A published Venue Presentation must be coherent enough for a visitor to understand where they are and what they are choosing.
4. A Venue Presentation should not promise what the restaurant cannot operationally support.

### Space Rules

1. A Space belongs to a Venue.
2. A Space exists because it helps visitors understand atmosphere, layout, or choice.
3. A Space can exist without a reservable table.
4. A Space should be retired or updated when it no longer reflects venue reality.

### Scene Rules

1. A Scene should belong to a Space or directly support venue orientation.
2. A Scene should not exist without truthful Media Asset support.
3. A Scene should answer a visitor question, not merely decorate the experience.
4. A Scene can exist before publication.
5. A Scene should become inactive when it no longer represents reality.

### Navigation Point Rules

1. A Navigation Point belongs to a Venue Presentation.
2. A Navigation Point should lead to a meaningful next Scene or Space.
3. A Navigation Point should use human spatial language, not technical structure.
4. Navigation should reduce confusion, not create exploration for its own sake.

### Table and Reservable Option Rules

1. A Table belongs to one Venue.
2. A Table normally belongs to one current Space at a time.
3. A Table may move between Spaces when venue reality changes.
4. A Table does not have to be visitor-reservable.
5. A Reservation can exist without a specific Table.
6. A Reservation may reference a Space, Table, or general venue availability through a Reservable Option.
7. A Reservable Option must represent something the restaurant can honestly offer, request, or confirm.

### Availability Rules

1. Availability applies to something the restaurant can offer.
2. Availability must reflect real service capacity, not only physical capacity.
3. Availability can be reduced or blocked by operational reality.
4. Availability should not create promises the staff cannot reasonably fulfill.

### Reservation Rules

1. A Reservation must belong to a Venue.
2. A Reservation must have a time-related intent.
3. A Reservation may be created by a Visitor or Staff Member.
4. A Reservation may include Guest Expectations.
5. A Reservation may be general, space-based, or table-based.
6. A Reservation should preserve enough context for staff to understand what the visitor believed they were choosing.
7. A Reservation should distinguish confirmed promises from preferences.

### Guest Expectation Rules

1. Guest Expectations should be tied to visitor meaning, not internal restaurant jargon.
2. Guest Expectations should help staff fulfill the visit.
3. Guest Expectations should not overstate guarantees.
4. Guest Expectations may exist without a specific table.

### Operational Block Rules

1. An Operational Block must have a business reason.
2. An Operational Block should affect Availability.
3. An Operational Block should be understandable to staff.
4. An Operational Block should end when the operational reason ends.

## MVP Scope Classification

### Core MVP

- Business
- Venue
- Venue Presentation
- Space
- Scene
- Navigation Point
- Reservable Option
- Table as optional detail
- Availability
- Reservation
- Visitor as actor
- Staff Member simplified
- Media Asset
- Guest Expectation lightweight
- Operational Block simple

Reason:

These concepts are required to deliver the smallest version of the product vision: a truthful venue presentation that helps visitors choose and lets restaurants receive reservations with context.

### Future Expansion

- Area as distinct from Space
- Layout
- Occasion as a separate concept
- persistent Visitor profile
- advanced Staff roles
- multi-location business groups
- events and buyouts
- cancellation policy
- deposit policy
- accessibility profile
- language/localization profile
- guest communication history
- analytics about space preference

Reason:

These may become important, but they are not required to prove the core product value.

### Experimental

- Experience as a standalone entity
- guided recommendation logic
- personalized visitor preferences
- confidence scoring
- mood matching
- automated venue quality evaluation

Reason:

These ideas may help later, but they risk abstracting the product before the basic visitor confidence loop is validated.

## Complexity Review

### Duplicated Concepts

Experience and Venue Presentation overlap.

Decision:

Keep Venue Presentation as the entity. Treat Experience as the visitor outcome.

Area and Space overlap.

Decision:

Use Space in MVP. Add Area only if real venues require a second level of spatial meaning.

Table and Reservable Option overlap.

Decision:

Use Reservable Option as the promise layer. Table is only one possible kind of reservable thing.

### Unnecessary Entities Removed

Removed from core MVP:

- Area
- Layout
- Occasion
- Experience as entity
- Navigation Path
- persistent Visitor profile

Reason:

Each adds complexity before the product proves the core value.

### Hidden Complexity

The most dangerous hidden complexity is promise management.

The product may show a space or table, but the restaurant may not be able to guarantee it.

Therefore the domain needs Reservable Option and Guest Expectation to separate:

- what the visitor saw
- what the visitor prefers
- what the restaurant confirms
- what is only illustrative context

### Over-Engineering Risk

The model could become too detailed if every venue detail becomes an entity.

Guardrail:

Only model things that affect visitor confidence, restaurant operations, or trust.

### Missing Concepts

The model needs a way to represent operational truth.

Availability alone is too abstract, so Operational Block is included.

The model also needs a way to preserve visitor meaning, so Guest Expectation is included.

### Simplified Core

The simplest strong core is:

Business owns Venue.

Venue has Venue Presentation.

Venue Presentation organizes Spaces, Scenes, Navigation Points, and Media Assets.

Spaces may contain Tables.

Reservable Options define what can be honestly offered.

Availability and Operational Blocks control what can be offered now.

Visitor creates Reservation with Guest Expectations.

Staff Members maintain truth and fulfill reservations.

## Final Conceptual Domain Model

The core business domain is not "restaurants with bookings."

It is:

> Businesses present real venues through meaningful spaces and scenes, visitors build confidence by exploring those spaces, and reservations preserve the chosen context without creating false promises.

This domain model should become the foundation for future architecture, API design, database design, permissions, and business logic without depending on any specific technology.

The simplest possible domain capable of delivering the product vision.
