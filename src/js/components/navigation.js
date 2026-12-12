"use strict";

/**
 * Navigation Component
 * --------------------
 * Handles the navigation interactions, including:
 * - Opening and closing the navigation
 * - Updating ARIA attributes
 * - Switching the navigation toggle icon
 * - Closing the navigation on outside clicks
 * - Closing the navigation when a navigation link is selected
 * - Hiding and showing the header based on scroll direction
 */

// ---------------------------------------------------------------------------
// Imports
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------
export function initNavigation() {
  // -----------------------------------------------------------------------
  // DOM Elements
  // -----------------------------------------------------------------------
  const navigation = {
    header: document.querySelector(".header"),
    navToggleButton: document.querySelector(".js-nav-toggle"),
    navList: document.querySelector(".nav__list"),
    navToggleIcon: document.querySelector(".nav__toggle-icon"),
    navLinks: document.querySelectorAll(".nav__link"),
  };

  // -----------------------------------------------------------------------
  // Guard Clause
  // -----------------------------------------------------------------------
  if (
    !navigation.navToggleButton ||
    !navigation.navList ||
    !navigation.navToggleIcon
  ) {
    return;
  }

  // -----------------------------------------------------------------------
  // Event Listeners
  // -----------------------------------------------------------------------
  navigation.navToggleButton.addEventListener("click", () => {
    toggleNavigation(navigation);
  });

  navigation.navLinks.forEach((navLink) => {
    navLink.addEventListener("click", () => {
      closeNavigation(navigation);
    });
  });

  document.addEventListener("click", (event) => {
    if (!isClickInsideNavigation(event)) {
      closeNavigation(navigation);
    }
  });

  document.addEventListener("auth-modal:opening", () => {
    closeNavigation(navigation);
  });

  // Initialize viewport resize behavior
  initNavigationResize(navigation);

  // Initialize header scroll behavior
  initHeaderScroll(navigation);
}

// ---------------------------------------------------------------------------
// Private Helper Functions
// ---------------------------------------------------------------------------
function toggleNavigation(navigation) {
  navigation.navList.classList.toggle("nav__list--active");

  const isOpen = isNavigationOpen(navigation);

  document.body.classList.toggle("body--no-scroll", isOpen);

  if (!isOpen) {
    resetMegaMenus(navigation);
  }

  updateNavigationToggleButton(navigation);
}

function closeNavigation(navigation) {
  navigation.navList.classList.remove("nav__list--active");

  document.body.classList.remove("body--no-scroll");

  resetMegaMenus(navigation);

  updateNavigationToggleButton(navigation);
}

function resetMegaMenus(navigation) {
  const megaMenuItems = navigation.navList.querySelectorAll(".nav__item--mega");

  megaMenuItems.forEach((megaMenuItem) => {
    megaMenuItem.classList.remove("nav__item--mega-active");

    const trigger = megaMenuItem.querySelector(".nav__trigger");

    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

function updateNavigationToggleButton(navigation) {
  const isOpen = isNavigationOpen(navigation);

  navigation.navToggleButton.setAttribute("aria-expanded", isOpen);
  navigation.navToggleButton.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu",
  );
  navigation.navToggleIcon.classList.toggle("fa-bars", !isOpen);
  navigation.navToggleIcon.classList.toggle("fa-xmark", isOpen);
}

function isNavigationOpen(navigation) {
  return navigation.navList.classList.contains("nav__list--active");
}

function initNavigationResize(navigation) {
  const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");

  desktopBreakpoint.addEventListener("change", () => {
    navigation.navList.classList.add("nav__list--no-transition");

    // Force the browser to apply the transition override.
    navigation.navList.offsetHeight;

    requestAnimationFrame(() => {
      navigation.navList.classList.remove("nav__list--no-transition");
    });

    if (!desktopBreakpoint.matches) {
      closeNavigation(navigation);
    }
  });
}

function initHeaderScroll(navigation) {
  if (!navigation.header) {
    return;
  }

  let lastScrollY = window.scrollY;

  const scrollThreshold = 8;

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;

      // Always show the header at the top.
      if (currentScrollY <= 0) {
        navigation.header.classList.remove("header--hidden");
        lastScrollY = currentScrollY;
        return;
      }

      // Ignore insignificant scroll movements.
      if (Math.abs(currentScrollY - lastScrollY) < scrollThreshold) {
        return;
      }

      // Keep the header visible while the mobile menu is open.
      if (isNavigationOpen(navigation)) {
        navigation.header.classList.remove("header--hidden");
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down: hide the header.
        navigation.header.classList.add("header--hidden");
      } else {
        // Scrolling up: show the header.
        navigation.header.classList.remove("header--hidden");
      }

      lastScrollY = currentScrollY;
    },
    { passive: true },
  );
}

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------
function isClickInsideNavigation(event) {
  return event.target.closest(".nav");
}
