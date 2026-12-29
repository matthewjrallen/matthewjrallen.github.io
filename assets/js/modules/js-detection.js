import $ from "jquery";

// Lets stylesheets distinguish enhanced pages from the no-JavaScript baseline.
export function initJsDetection() {
  $(document.documentElement).addClass("has-js");
}
