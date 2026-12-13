// Controller for the project page: read the slug, find the project,
// hand it to the (pure) view, wire up page-specific interaction
// (scroll-to-top buttons, the title moving with the scroll,
// project-to-project navigation).

// Contents
//
// 1. Page
//    - initProjectPage()
//
// 2. Scrolling
//    - listenForScrollTop()
//    - trackScroll()
//    - clampedScrollY()

import { getProjectBySlug, getAdjacentProjects } from "../projects.js";
import { renderProject } from "./render.js";
import { initProjectNav } from "./projectNav.js";
import { setFromProject } from "../state.js";

// 1. Page

export function initProjectPage() {
  window.addEventListener('pagehide', setFromProject);

  const slug = new URLSearchParams(window.location.search).get("slug");
  const project = getProjectBySlug(slug);

  if (!project) {
    console.error("Project not found:", slug);
    return;
  }

  document.title = project.title;
  const adjacent = getAdjacentProjects(project);
  renderProject(project, adjacent);
  initProjectNav(adjacent);

  listenForScrollTop();
  trackScroll();
}

// 2. Scrolling

// Buttons marked `data-scroll-top` by render.js (the ticker title and "Top")
function listenForScrollTop() {
  document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  });
}

// One shared scroll listener for the page. Sets `--title-hidden` on <html>:
// how far the title's strip is pushed up under the logo, moved by each
// scroll and kept between 0 and the strip's height. Marks <html> with
// `scrolling-up` for the mobile project bar.
function trackScroll() {
  const root = document.documentElement;
  const ticker = document.querySelector('.project-ticker');
  let lastScrollY = clampedScrollY();
  let titleHidden = 0;

  window.addEventListener('scroll', () => {
    const y = clampedScrollY();
    if (y === lastScrollY) return;

    const headerOffset = parseFloat(getComputedStyle(root).getPropertyValue('--header-offset'));
    const stripHeight = ticker.offsetHeight - headerOffset;
    titleHidden = y === 0 ? 0 : Math.min(Math.max(titleHidden + y - lastScrollY, 0), stripHeight);

    root.style.setProperty('--title-hidden', `${titleHidden}px`);
    root.classList.toggle('scrolling-up', y < lastScrollY);
    lastScrollY = y;
  }, { passive: true });
}

// The scroll position without the bounce past either end on iOS
function clampedScrollY() {
  const maxY = document.documentElement.scrollHeight - window.innerHeight;
  return Math.min(Math.max(window.scrollY, 0), maxY);
}
