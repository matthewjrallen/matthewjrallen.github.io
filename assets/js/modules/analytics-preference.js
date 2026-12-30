import $ from "jquery";
import { getAnalyticsStatus, setAnalyticsEnabled } from "./analytics.js";

// The opt-out control on the privacy page.
export function initAnalyticsPreference() {
  const $control = $(".analytics-preference__control");

  if (!$control.length) return;

  const $status = $control.find(".analytics-preference__status");
  const $button = $control.find(".analytics-preference__button");
  let saved = true;

  const describe = ({ signal, blocked, optedOut }) => {
    if (signal) return `Analytics is off because your browser sends a ${signal} signal.`;
    if (blocked) return "Analytics is off because your browser is blocking storage for this site.";
    if (!saved) {
      return optedOut
        ? "Analytics is off on this page, but your browser would not save your choice."
        : "Your browser would not save your choice.";
    }
    return optedOut ? "Analytics is turned off in this browser." : "Analytics is allowed in this browser.";
  };

  const render = () => {
    const status = getAnalyticsStatus();

    $status.text(describe(status));
    $button
      .text(status.optedOut ? "Turn on analytics" : "Turn off analytics")
      .prop("hidden", Boolean(status.signal) || status.blocked);
  };

  $button.on("click", () => {
    saved = setAnalyticsEnabled(getAnalyticsStatus().optedOut);
    render();
  });

  $(window).on("storage pageshow", render);

  render();
  $control.prop("hidden", false);
  $(".analytics-preference__fallback").prop("hidden", true);
}
