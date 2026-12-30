import $ from "jquery";
import config from "../config/analytics.js";

const marketingParams = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

// Ad click identifiers and search keywords that the SDK collects by default.
const blockedProperties = [
  "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "gad_source", "fbclid", "msclkid",
  "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid",
  "ScCid", "SsCid", "oppref", "bfcid", "irclid", "_kx", "mc_cid", "ph_keyword",
];

const socialPlatforms = {
  "bsky.app": "bluesky",
  "mastodon.social": "mastodon",
  "linkedin.com": "linkedin",
  "instagram.com": "instagram",
  "threads.com": "threads",
  "threads.net": "threads",
  "x.com": "x",
  "twitter.com": "x",
  "youtube.com": "youtube",
  "facebook.com": "facebook",
};

let client;
let loading;
// Holds an opt-out for this page even if it could not be saved.
let optedOutHere = false;

function privacySignal() {
  const doNotTrack = navigator.doNotTrack ?? window.doNotTrack;

  if (navigator.globalPrivacyControl) return "Global Privacy Control";
  if (doNotTrack === "1" || doNotTrack === "yes") return "Do Not Track";
  return null;
}

// If storage cannot be read, an earlier opt-out cannot be ruled out.
function readPreference() {
  try {
    return localStorage.getItem(config.preferenceKey) === "off" ? "off" : "on";
  } catch {
    return "blocked";
  }
}

export function getAnalyticsStatus() {
  const preference = readPreference();

  return {
    signal: privacySignal(),
    blocked: preference === "blocked",
    optedOut: optedOutHere || preference === "off",
  };
}

function isAllowed() {
  const { signal, blocked, optedOut } = getAnalyticsStatus();
  return !signal && !blocked && !optedOut;
}

const isConfigured = () =>
  window.location.hostname === config.hostname && /^phc_[A-Za-z0-9]+$/.test(config.token);

const isSafeValue = (value) => value.length <= 100 && !value.includes("@");

const cleanPath = (path) =>
  path
    .split("/")
    .map((segment) => (/@|%40/i.test(segment) ? "redacted" : segment))
    .join("/");

// Keeps campaign tags on this site's URLs, and only the origin of other sites' URLs.
function cleanUrl(value) {
  if (value === "$direct") return value;

  let url;
  try {
    url = new URL(value);
  } catch {
    return undefined;
  }

  if (url.origin !== window.location.origin) return `${url.protocol}//${url.host}/`;

  const query = new URLSearchParams(
    [...url.searchParams].filter(([key, param]) => marketingParams.includes(key) && isSafeValue(param)),
  ).toString();

  return url.origin + cleanPath(url.pathname) + (query && `?${query}`);
}

// Runs on every event before it is sent.
function sanitise(event) {
  if (!event || !isAllowed()) return null;

  const properties = { ...event.properties };

  for (const key of [...blockedProperties, "$set", "$set_once"]) delete properties[key];

  for (const [key, value] of Object.entries(properties)) {
    if (typeof value !== "string") continue;

    if (/(url|referrer)$/i.test(key)) properties[key] = cleanUrl(value);
    else if (/pathname$/i.test(key)) properties[key] = cleanPath(value);
    else if (marketingParams.includes(key) && !isSafeValue(value)) delete properties[key];
  }

  const { $set, $set_once, ...rest } = event;
  return { ...rest, properties };
}

const options = {
  api_host: config.apiHost,
  ui_host: config.uiHost,
  defaults: "2026-08-30",

  cookieless_mode: "always",
  persistence: "memory",
  disable_persistence: true,
  person_profiles: "never",

  capture_pageview: true,
  capture_pageleave: false,
  autocapture: false,
  rageclick: false,
  capture_dead_clicks: false,
  capture_heatmaps: false,
  capture_performance: false,
  capture_exceptions: false,
  disable_session_recording: true,
  disable_surveys: true,
  disable_surveys_automatic_display: true,
  disable_product_tours: true,
  disable_conversations: true,
  disable_web_experiments: true,
  // Also stops the SDK fetching remote settings that could switch features on.
  advanced_disable_flags: true,
  advanced_disable_feature_flags: true,
  advanced_disable_toolbar_metrics: true,
  disable_external_dependency_loading: true,

  mask_personal_data_properties: true,
  // Sends each event immediately, so nothing is queued when a visitor opts out.
  request_batching: false,
  before_send: sanitise,
};

async function load() {
  // A separate chunk, downloaded only when analytics is going to run.
  const { default: posthog } = await import("posthog-js/dist/module.slim.no-external");

  // The visitor may have opted out while it was downloading.
  if (!isAllowed()) {
    loading = undefined;
    return;
  }

  posthog.init(config.token, options);
  client = posthog;
}

function start() {
  if (!isConfigured() || !isAllowed()) return;

  // A blocked or failed request must never affect the site.
  loading ??= load().catch(() => {});
}

// PostHog ignores its opt-out methods in cookieless "always" mode. Clearing __loaded makes
// the SDK drop every request, including retries of earlier ones.
function syncClient() {
  if (client) client.__loaded = isAllowed();
}

// Returns false if the browser would not save the choice.
export function setAnalyticsEnabled(enabled) {
  let saved = true;
  optedOutHere = !enabled;

  try {
    if (enabled) localStorage.removeItem(config.preferenceKey);
    else localStorage.setItem(config.preferenceKey, "off");
  } catch {
    saved = false;
  }

  syncClient();
  if (enabled) start();

  return saved;
}

export function trackEvent(name, properties = {}) {
  if (!isAllowed()) return;

  const send = () => {
    if (!isAllowed()) return;

    try {
      // sendBeacon survives the navigation that follows a link click.
      client?.capture(name, properties, { send_instantly: true, transport: "sendBeacon" });
    } catch {
      // Analytics failures are ignored.
    }
  };

  if (client) send();
  else loading?.then(send);
}

// data-analytics-app-name="Example" becomes { app_name: "Example" }.
function attributeProperties(element) {
  return Object.fromEntries(
    Object.entries(element.dataset)
      .filter(([key]) => key.startsWith("analytics") && key !== "analyticsEvent")
      .map(([key, value]) => [
        key.slice("analytics".length).replace(/[A-Z]/g, (letter, index) => (index ? "_" : "") + letter.toLowerCase()),
        value,
      ]),
  );
}

// data-analytics-event wins; otherwise the destination decides. One element gives one event.
function describeClick(element) {
  let url;
  try {
    url = new URL(element.href);
  } catch {
    url = null;
  }

  const isWeb = url?.protocol === "https:" || url?.protocol === "http:";
  const domain = isWeb ? url.hostname.replace(/^www\./, "") : null;
  const isExternal = isWeb && domain !== config.hostname && url.hostname !== window.location.hostname;

  let name = element.dataset.analyticsEvent;

  if (!name) {
    if (isWeb && /\.(dmg|pkg)$/i.test(url.pathname)) name = "app_download_clicked";
    else if (!isExternal) return null;
    else if (domain === "github.com" || domain === "gist.github.com") name = "github_link_clicked";
    else if (socialPlatforms[domain]) name = "social_link_clicked";
    else name = "external_link_clicked";
  }

  const properties = attributeProperties(element);

  if (isExternal) properties.destination_domain = domain;
  if (name === "social_link_clicked" && socialPlatforms[domain]) {
    properties.social_platform ??= socialPlatforms[domain];
  }

  return { name, properties };
}

function handleClick(event) {
  // Middle clicks arrive as auxclick. Skipping repeat clicks keeps a double-click to one event.
  if ((event.type === "auxclick" && event.button !== 1) || event.detail > 1) return;

  const element = event.target.closest?.("[data-analytics-event], a[href]");
  const click = element && describeClick(element);

  if (click) trackEvent(click.name, click.properties);
}

export function initAnalytics() {
  $(document).on("click auxclick", handleClick);
  // Applies a choice made in another tab, or before returning through the back/forward cache.
  $(window).on("storage pageshow", syncClient);

  start();
}
