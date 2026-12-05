# Maple Ward Public Library — Open Agentic Website

Part of the **Maple Ward Civic Life-Event Navigator**, built for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/). Three independent civic websites — Town Hall, the Public Library, and Local Transit — each publish their own open agent network, and the Town Hall planner coordinates a visit across all three in the visitor's browser.

**Live site:** https://maple-ward-library.netlify.app/

## What this site does

The Public Library covers library cards for new residents — including the requirement to bring a Resident Certificate issued by Town Hall — opening hours, and card pickup slots. Its agent answers its own card questions, can be called by the Town Hall and Transit agents for public lookups, and can open a prefilled card-visit draft that the visitor reviews and confirms in this site's own window.

## The three sites

| Site | Live URL | Repository |
| --- | --- | --- |
| Town Hall | https://yamatro.github.io/maple-ward-town-hall/ | https://github.com/YamaTro/maple-ward-town-hall |
| Public Library (this site) | https://maple-ward-library.netlify.app/ | https://github.com/YamaTro/maple-ward-library |
| Local Transit | https://maple-ward-transit.vercel.app/ | https://github.com/YamaTro/maple-ward-transit |

## Try it with your own key

The library hosts only static files and pays nothing for inference. Open the live site, browse the service information (it works with no key), then in the planner open **AI settings**, choose **Otari** or **OpenRouter**, paste your own key, and try a preset. Your key stays in page memory and is cleared on reload. Use fictional details.

## How it works

This site follows the Worldwide Agentic Web MVP Profile 0.3 (agentic-web commit `c670081c4b15610d68901e3ff648e5ae03ad7e6f`). It publishes `agent-manifest.json`, `maple_public_library.network.json`, `agent-mcp.json`, `.well-known/` discovery files and a `bridge/` page, and runs the upstream browser runtime in `runtime/` unchanged. Partner calls are cross-origin and consent-gated; shared reads run in hidden frames on this origin, and the card draft opens in this site's own window for confirmation.

Maple Ward is a fictional town; schedules, fees and rules are demo data. Drafts prepare an in-person visit — they do not book a live slot, issue a document, or collect payment.

## License

Apache-2.0 (see `LICENSE`).
