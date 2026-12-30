import path from "node:path";
import * as esbuild from "esbuild";

// Oldest supported browsers. All support native CSS nesting, cascade layers and container queries.
const browserTargets = ["chrome120", "edge120", "firefox121", "safari17.2"];

// `eleventy` is a production build; `eleventy --serve` and `--watch` are development.
const isProduction = () => process.env.ELEVENTY_RUN_MODE === "build";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const isPublished = ({ data }) => !data.draft && !data.placeholder;

const newestFirst = (a, b) => b.date - a.date;

export default function (eleventyConfig) {
  eleventyConfig.on("eleventy.before", async ({ directories }) => {
    await esbuild.build({
      entryPoints: ["assets/css/main.css", "assets/js/main.js"],
      outbase: "assets",
      outdir: path.join(directories.output, "assets"),
      bundle: true,
      format: "esm",
      // Dynamic imports become separate files, loaded on demand.
      splitting: true,
      chunkNames: "js/chunks/[name]-[hash]",
      target: browserTargets,
      minify: isProduction(),
      sourcemap: !isProduction(),
      // Root-relative url() references are served by passthrough copy, not bundled.
      external: ["/assets/*"],
      logLevel: "warning",
    });
  });

  eleventyConfig.addWatchTarget("./assets/");
  eleventyConfig.setNunjucksEnvironmentOptions({ trimBlocks: true, lstripBlocks: true });

  // Full reloads keep JavaScript state in step with template changes.
  eleventyConfig.setServerOptions({ domDiff: false });

  for (const directory of ["images", "fonts", "icons"]) {
    eleventyConfig.addPassthroughCopy(
      { [`src/assets/${directory}`]: `assets/${directory}` },
      { dot: false },
    );
  }
  eleventyConfig.addPassthroughCopy("CNAME");

  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && isProduction()) return false;
  });

  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/blog/**/*.md").sort(newestFirst),
  );
  eleventyConfig.addCollection("projects", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/projects/**/*.md").sort(newestFirst),
  );

  eleventyConfig.addFilter("absoluteUrl", (url, base) => new URL(url, base).href);
  eleventyConfig.addFilter("readableDate", (date) => dateFormatter.format(date));
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));

  // Development shows every navigation item; production hides unfinished pages.
  eleventyConfig.addFilter("publishedNavigation", (items, pages) =>
    isProduction()
      ? items.filter((item) => pages.some((page) => page.url === item.url && isPublished(page)))
      : items,
  );
  eleventyConfig.addFilter("indexable", (pages) =>
    pages.filter((page) => page.url && isPublished(page) && !page.data.noindex),
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
