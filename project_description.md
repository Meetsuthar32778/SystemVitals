# PC Compatibility & Upgrade Advisor — Product Concept

## 1. Problem

Anyone upgrading or building a PC runs into the same anxiety: **will this component actually work with everything else?** This shows up in two distinct situations:

- **Existing owners** don't know what's safe to upgrade in their current machine, what will actually fix their slowdown, or whether a part they're eyeing will even fit or work with what they already have.
- **New builders** don't know if the parts they've picked are compatible with each other, whether they're wasting budget on the wrong things, or whether the build will still be usable in 2-3 years.

Both cases come down to the same root uncertainty: compatibility and performance-matching, without a reliable way to check it.

## 2. Market Gap

The "new builder" side of this space is already crowded. Tools like PCPartPicker, EasyPC, and several other build-and-check platforms already do a solid job flagging socket mismatches, RAM type conflicts, PSU sizing, and case clearance for a build you're assembling from scratch — this is a mature, well-served category.

The "existing owner" side looks equally crowded at a glance (bottleneck calculators are everywhere), but nearly all of them share the same weakness: **they are manual dropdown tools.** The user has to correctly identify and select their own CPU, GPU, and RAM from a list. None of them actually read the machine.

**That's the gap**: an application that auto-detects a user's real hardware — instead of trusting them to type it in correctly — and turns that into upgrade recommendations. Nothing in the current market does the scan-and-recommend loop end to end.

## 3. Solution

One product, two entry points, sharing the same underlying compatibility engine and parts database.

### Track 1 — Existing Owner (the differentiated core)
A lightweight local agent scans the user's actual system:
- CPU, GPU, RAM (capacity, speed, slots used/free)
- Motherboard chipset and socket
- Storage type and free bays
- PSU wattage (best-effort auto-detection, with manual entry as fallback since this is hard to read programmatically)
- Case form factor

This snapshot is checked against the compatibility engine and turned into:
- What's currently upgradeable
- What's compatible with the parts already installed
- Ranked upgrade recommendations targeted at removing the biggest bottleneck for the user's actual use case (gaming, rendering, dev work, general use)

### Track 2 — New Builder
A guided web wizard: budget in, use case in, a complete build out — respecting compatibility constraints (socket, RAM type, PSU headroom, case clearance) the same way existing tools do, but with future-proofing built into the ranking (socket runway, PSU headroom for a future GPU, case airflow/expansion room), not just "does it fit today." Users can swap individual parts with the recommendation and compatibility score recalculating live.

Because both tracks run on the same compatibility database and rules engine, Track 2 is a second interface on top of Track 1's infrastructure — not a second product to build from scratch.

## 4. Target Market & Tiering

Usage frequency and willingness to pay diverge sharply between casual users and professional/business users, so the product splits along that line rather than by feature restriction alone.

**Free — Individual / occasional users**
People upgrading or building a PC once every few years. High volume, low frequency, low willingness to pay for a subscription — but valuable as the top-of-funnel and word-of-mouth driver for the product.

**Paid — Two separate business plans, not one generic tier**

| | PC Builder Shop Owners | Enterprise IT |
|---|---|---|
| Use case | Fast, accurate quotes for walk-in customers; fewer returns from incompatible builds | Fleet-wide hardware inventory and refresh planning |
| Key features | Inventory-aware recommendations (only suggest what the shop stocks), fast quoting, unlimited scans | Multi-device scanning, asset inventory, exportable reports for procurement, multi-user accounts / SSO |
| Pricing shape | Flat monthly fee per shop | Per-device or per-seat, likely quote-based for larger accounts |
| Sales motion | Self-serve or light-touch local demo | Longer sales cycle, needs security review and track record |

**Go-to-market sequencing**: start with shop owners as the beachhead segment — locally reachable, fast decision-making, easy to demo in person. Use that traction and revenue to fund building out the fleet-management features enterprise IT actually needs, then move upmarket once there's proof the product works.

## 5. Secondary Revenue

- **Affiliate/referral links** on recommended parts (Amazon.in, Flipkart, regional retailers) — a background layer on the free tier, not the primary plan. Electronics commissions are thin in India (roughly 1-4% depending on platform and category), so this supplements revenue rather than sustaining the business.
- **Assembly/service referrals** — once there's volume, a referral fee from local system-builders for customers who arrive with a ready-made, verified parts list.

## 6. Why This Isn't PC-Fusion

PC-Fusion (existing project) is a parts-listing e-commerce site. This product is a diagnostic and recommendation engine — a fundamentally different problem (hardware detection, a compatibility rules database, and a recommendation algorithm rather than a product catalog). Keeping them separate keeps this product focused and lets it stand as its own thing rather than a feature bolted onto a listing site.

## 7. Open Questions to Validate

- What's the right free-tier usage cap for a shop owner (e.g., limited scans/month) that nudges an upgrade without feeling like a bait-and-switch?
- Will individual users trust installing a local scanning agent? Worth testing with a simple landing page before building the full agent.
- PSU detection is a real technical constraint — plan for manual entry as a fallback rather than promising full auto-detection.
- Keeping the compatibility/parts database current as new hardware ships monthly needs an ongoing update process, not a one-time build.
