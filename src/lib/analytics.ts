// PostHog analytics without cookies or local storage: pageviews per locale, the Android
// download click (the conversion) and a few engagement events. Without a
// PUBLIC_POSTHOG_KEY, initAnalytics() and track() do nothing and the site works as usual.
import posthog from "posthog-js";
import type { Lang } from "../i18n";

const KEY = import.meta.env.PUBLIC_POSTHOG_KEY as string | undefined;

// Where events are sent.
//   unset (production) → "/ingest", the reverse proxy in netlify.toml, so ad
//                        blockers don't drop events
//   set   (local .env) → used as-is; points straight at PostHog, because
//                        `npm run dev` doesn't apply netlify.toml rewrites
// `||` rather than `??` so an empty value counts as unset.
const HOST =
    (import.meta.env.PUBLIC_POSTHOG_HOST as string | undefined) || "/ingest";

// PostHog's real app URL, so its links and toolbar don't point at our domain.
// Keep the region in step with netlify.toml.
const UI_HOST = "https://eu.posthog.com";

// Shared across every component <script> that imports this module (Astro/Vite
// dedupe the import), so `track()` sees the flag set by initAnalytics().
let ready = false;

/**
 * Starts PostHog once, without cookies, and wires up the declarative click events.
 * Does nothing when no key is configured.
 *
 * @param locale - The current page locale, attached to every event.
 */
export function initAnalytics(locale: Lang): void {
    if (ready || !KEY) {
        return;
    }

    posthog.init(KEY, {
        api_host: HOST,
        ui_host: UI_HOST,
        // In-memory only, so no cookie banner is needed. PostHog's own
        // `cookieless_mode` dropped events: they showed in Live but were never saved.
        // Downside: a returning visitor can count as a new person, which is fine for
        // measuring visit → download.
        persistence: "memory",
        capture_pageview: true,
        capture_pageleave: true,
        // Autocapture uncaught JS errors so real-world breakage surfaces.
        capture_exceptions: true,
        cross_subdomain_cookie: false,
        person_profiles: "identified_only",
    });

    // Every event is segmentable by language (each locale is its own URL).
    posthog.register({ locale });
    ready = true;

    // Declarative events: any element carrying data-ph-event fires that event on
    // click, with its other data-ph-* attributes as properties. Powers the
    // download / CTA conversions with no per-component JS. Uses delegation so it
    // also covers elements added after init.
    document.addEventListener("click", (e) => {
        const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
            "[data-ph-event]",
        );
        const event = el?.dataset.phEvent;
        if (!event) {
            return;
        }
        track(event, phProps(el.dataset));
    });
}

/**
 * Captures a named event. Does nothing until initAnalytics() has run with a key.
 *
 * @param event - The name of the event.
 * @param props - Optional properties to attach to the event.
 */
export function track(event: string, props?: Record<string, unknown>): void {
    if (!ready) {
        return;
    }
    posthog.capture(event, props);
}

/**
 * Turns an element's data-ph-* attributes into event properties, without the event
 * name itself: `data-ph-platform="android"` becomes `platform: "android"`.
 *
 * @param dataset - The dataset of the element with the data-ph-* attributes.
 * @returns The event properties.
 */
function phProps(dataset: DOMStringMap): Record<string, string> {
    const props: Record<string, string> = {};
    for (const [key, value] of Object.entries(dataset)) {
        if (key === "phEvent" || !key.startsWith("ph") || value == null) {
            continue;
        }
        const name = key.slice(2); // strip the "ph" prefix
        props[name.charAt(0).toLowerCase() + name.slice(1)] = value;
    }
    return props;
}
