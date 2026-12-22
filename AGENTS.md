# Architecture rules

- Keep organiser-supplied support-only service details in client data modules so regional availability can be tested without changing assistant knowledge.

- Keep the festival theme scoped to its page and dialog using semantic tokens so rebranding does not recolour other JAT Hub pages.
- Reference uploaded event logos through Lovable Assets pointers; keep a real square favicon in public for browser compatibility.
- The Future of Youth series page lives at /future-of-youth (component src/pages/FutureOfYouth.tsx); /future-of-us only exists as a redirect so older links keep working.
- Keep the festival privacy notice at /future-of-youth/privacy-policy as a dedicated page in the scoped youth theme, linked from the festival page; do not change the site-wide footer for festival-only policies.
- Use AI Elements and AI SDK UI-message streaming for the embedded attendee assistant; keep model calls and organiser JSON in its Cloud function, never accept client-supplied knowledge as authoritative.
- Replace the assistant's server-side event-knowledge.json with organiser-supplied facts when available; an empty facts array must return the explicit unavailable-information response without calling AI.
- Keep the draft Guildford floor plan in a dedicated festival subpage with an SVG drawing driven by client data; use one shared units-per-metre scale for courts and tables so physical proportions remain consistent while preserving exact counts and later exhibitor allocations.
- Give every floor-plan table a unique number in one shared table collection, preserving existing numbers unless explicitly renumbered; this keeps marketplace, presentation and registration selection consistent.
- Define floor-plan aisle waypoints in client data and generate the SVG path from them so routing can be checked against table footprints.
- Keep Invention World Cup styles scoped and its schedule and informational content in client data; use a shared Outlet layout for /iwcup pages, preserve organiser policy scope, and leave translated editions and enquiry processing with the official site rather than duplicating those services.