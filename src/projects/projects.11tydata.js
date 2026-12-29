// Defaults for every case study in this directory. index.njk overrides them in its front matter.
export default {
  layout: "layouts/project.njk",
  permalink: "/projects/{{ page.fileSlug | slugify }}/",
};
