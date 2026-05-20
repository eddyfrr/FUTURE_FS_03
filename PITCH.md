# Mlima Café — Website Pitch

**Prepared by:** Edmund Rwegasira
**For:** Mlima Café (Masaki, Dar es Salaam)
**Submitted under:** Future Interns · FUTURE_FS_03

---

## The problem

Mlima Café has built a loyal following on the ground — Friday acoustic nights are packed, the brunch crowd is regulars — but the online presence is doing none of that work. Today a curious first-time customer who Googles "best café Masaki" lands on a mostly-empty Google profile and an Instagram grid. There is:

- **No discoverable menu.** People who can't decide before they arrive often don't arrive.
- **No reservation path.** Larger groups (4+) drop off because they can't pre-book in a single tap.
- **No story.** The single biggest differentiator — roasting your own beans from Mbeya & Kilimanjaro — is invisible to anyone who isn't already in the room.
- **No data feedback loop.** Every WhatsApp ping and missed call is a lead that disappears into a chat history.

## The proposal — what this website does

A small, fast, mobile-first site built around **three jobs**:

1. **Convert searches into walk-ins.** A clear menu with prices, prominent hours, address, phone, and map — the things people *actually* search a café for. SEO meta tags + structured page titles so "café Masaki" and "brunch Dar es Salaam" land on Mlima.
2. **Capture reservations without a backend headache.** The reservation form pre-fills a WhatsApp message to the café's existing business number. Zero new tools to learn, but every request is now structured (name, party size, date, time) instead of a freeform "hi can I book for tomorrow?".
3. **Tell the story.** The About page and the "What we believe" block on the home page give a first-time visitor a reason to choose Mlima over a generic café.

## What's already built and live

- **5 polished pages** (Home, Menu, About, Gallery, Contact) with a consistent warm-cream visual identity.
- **Mobile-first design** — 70%+ of café searches happen on mobile.
- **Reservation form → WhatsApp** integration ready for the café's number.
- **Allergen line** on the menu (important and cheap).
- **OpenStreetMap embed** — no Google Maps key needed.
- **Editable single source of truth** at `src/data/site.js` so the owner (or someone on staff) can update the menu in 60 seconds.

## How it grows the business

| Lever                              | Before                              | After                                          | Why it matters                                              |
| ---------------------------------- | ----------------------------------- | ---------------------------------------------- | ----------------------------------------------------------- |
| Search visibility                  | Google profile only                 | Full SPA with meta/OG tags + sitemap           | More inbound traffic at no marginal cost                    |
| Menu discoverability               | DMs to ask "do you have X?"         | Public, current menu with prices               | Reduces friction → more first visits                        |
| Reservations (4+ groups)           | Phone tag                           | One-tap WhatsApp with structured details       | Captures the bookings that currently leak                   |
| Brand differentiation              | "A café in Masaki"                  | "Mbeya & Kilimanjaro beans, roasted Mondays"   | Justifies a small price premium                             |
| Private-event enquiries            | Word of mouth                       | Dedicated section + direct email CTA           | New revenue line (the upstairs room)                        |

A reasonable conservative target: **+15 reservations / month** from the website in the first 90 days, on top of the existing walk-in base.

## How it grows *with* the business — the integration play

This site is wired to plug into a CRM I've already built (**FUTURE_FS_02 — Mini CRM**). Today the reservation form opens WhatsApp; one line change makes it also POST every reservation into the CRM as a lead. The owner then sees:

- A live dashboard of every inbound request (web + WhatsApp + portfolio referrals)
- Reservation → Confirmed → Seated → Repeat-visitor status pipeline
- Notes for VIP guests ("birthday allergic to peanuts")
- Filterable history for analytics ("how many private-event enquiries this quarter?")

That's a 2-hour follow-up engagement, not part of the launch scope, but the site is designed for it.

## Engagement & timeline

- **Phase 1 — Today (done):** Live demo site, editable content, deployable to Vercel/Netlify in under 10 minutes.
- **Phase 2 — Week 1 (with owner buy-in):** Plug in real photos, swap to real WhatsApp number, point the `mlimacafe.co.tz` domain at the build, register with Google Business Profile.
- **Phase 3 — Month 1:** Add the CRM hookup, start tracking reservation conversion, A/B the hero CTA (reserve vs. see menu).

## Cost & maintenance

- **Hosting:** Free tier on Vercel/Netlify covers a café-scale site indefinitely.
- **Domain:** ~$12/year.
- **Maintenance:** ~30 minutes / month to refresh menu, gallery, and seasonal offers. The content file is plain JavaScript; one person on staff can be trained in 15 minutes.

## What I need from the owner

- A real WhatsApp Business number for the reservation pipe.
- 8–12 real photos (or 30 minutes of my time to shoot them on a Saturday morning).
- The current menu with prices, in writing.
- The domain (`mlimacafe.co.tz` or similar) — I can register it on the owner's behalf and transfer.

---

This is a *small* website, deliberately. The win is that every page is doing a job. Nothing is decorative; everything either earns a visit, earns a reservation, or earns a story worth retelling.
