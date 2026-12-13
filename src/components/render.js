// Pure view: Project -> HTML string. No side effects beyond writing to
// #projectContent, no data lookup — the caller (projectPage.js) hands
// it a resolved Project and its { prev, next } neighbours.

// Contents
//
// 1. Project Page
//    - EMPHASIS_CLASS
//    - renderProject()
//    - imageClass()

import { getGalleryImages, getCoverImage, imageUrl } from "../projects.js";
import { edgeArrowsHTML, halvesHTML, mobileBarHTML, nextProjectHTML } from "./projectNav.js";

// 1. Project Page

const EMPHASIS_CLASS = {
  large:  "img-large",
  medium: "img-medium",
  small:  "img-small",
};

export function renderProject(project, adjacent) {
  const container = document.getElementById("projectContent");
  if (!container) return;

  const hero = getCoverImage(project);
  const gallery = getGalleryImages(project);

  const factsHTML = `
    <dt>Location</dt><dd>${project.location}</dd>
    <dt>Type</dt><dd>${project.type}</dd>
    <dt>Program</dt><dd>${project.program}</dd>
    <dt>Year</dt><dd>${project.year}</dd>
  `;

  const descHTML = project.description.map((paragraph) => `<p>${paragraph}</p>`).join('');

  const galleryHTML = gallery.map((image) => `
    <div class="${imageClass(image)}">
        <img src="${imageUrl(project, image)}" alt="${image.alt}">
        ${image.caption ? `<p class="img-caption">${image.caption}</p>` : ''}
    </div>`).join('');

  container.innerHTML = `
    <div class="project-ticker">
      <button class="project-ticker-btn" data-scroll-top>
        ${project.title}
      </button>
    </div>

    ${edgeArrowsHTML(adjacent)}
    ${mobileBarHTML(adjacent)}

    <div class="img-large img-cover">
      <img src="${imageUrl(project, hero)}" alt="${hero.alt}">
      ${halvesHTML(adjacent)}
    </div>

    <div class="project-intro-block">
      <h1 class="project-title">${project.title}</h1>
      <div class="project-desc">${descHTML}</div>
      <dl class="project-facts">${factsHTML}</dl>
    </div>

    ${galleryHTML}

    <div class="project-top-btn-wrap">
      <button class="project-top-btn" data-scroll-top>
        Top
      </button>
    </div>

    ${nextProjectHTML(adjacent)}
  `;
}

function imageClass(image) {
  return EMPHASIS_CLASS[image.emphasis] || EMPHASIS_CLASS.large;
}
