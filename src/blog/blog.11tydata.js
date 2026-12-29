// Defaults for every post in this directory. index.njk overrides them in its front matter.
export default {
  layout: "layouts/post.njk",
  permalink: "/blog/{{ page.fileSlug | slugify }}/",
  type: "article",
};
