import { initAnalytics } from "./modules/analytics.js";
import { initAnalyticsPreference } from "./modules/analytics-preference.js";
import { initJsDetection } from "./modules/js-detection.js";
import { initNavigation } from "./modules/navigation.js";

initJsDetection();
initNavigation();
// Last, so that the site is already working if analytics fails.
initAnalytics();
initAnalyticsPreference();
