import $ from "jquery";

// Must match the desktop breakpoint in assets/css/components/navigation.css.
const desktopQuery = "(width >= 48rem)";

// Turns the always-visible links into a disclosure below the desktop breakpoint.
export function initNavigation() {
  const $toggle = $(".site-navigation-toggle");
  const $nav = $("#site-navigation");

  if (!$toggle.length || !$nav.length) return;

  const [toggle] = $toggle;
  const [nav] = $nav;
  const desktop = window.matchMedia(desktopQuery);
  const isOpen = () => $toggle.attr("aria-expanded") === "true";

  const render = (open) => {
    $toggle.attr("aria-expanded", String(open));
    // Removes the links from the tab order and accessibility tree while they animate away.
    $nav.prop("inert", !open && !desktop.matches);
  };

  // Transitions apply only to user actions, never to page load or breakpoint changes.
  const setOpen = (open) => {
    if (!open && nav.contains(document.activeElement)) toggle.focus();
    $nav.addClass("is-animated");
    render(open);
  };

  $toggle.on("click", () => setOpen(!isOpen()));

  $nav.on("click", "a", () => {
    if (isOpen()) setOpen(false);
  });

  $nav.on("transitionend", (event) => {
    if (event.target === nav) $nav.removeClass("is-animated");
  });

  $(document).on("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });

  $(document).on("click", (event) => {
    if (isOpen() && !$(event.target).closest($toggle.add($nav)).length) setOpen(false);
  });

  desktop.addEventListener("change", () => {
    // Read before rendering: hiding an element can drop its focus.
    const focused = document.activeElement;
    $nav.removeClass("is-animated");
    render(false);

    if (!desktop.matches && nav.contains(focused)) toggle.focus();
  });

  $toggle.prop("hidden", false);
  // Stay open if someone has already tabbed into the links.
  render(!desktop.matches && nav.contains(document.activeElement));
  $(document.documentElement).removeClass("is-navigation-pending");
}
