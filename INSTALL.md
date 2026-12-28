# 350 Words: December 2026 design update

This is an overlay for your existing Hugo project. It is not a replacement Git repository. It retains Ed v0.9.0 as a Hugo module and overrides the layout from the project itself.

## Install on Windows

1. Stop any running Hugo server (Ctrl+C in its console).
2. Make a backup of the current project folder, including its hidden .git directory, or make sure your existing changes are committed and pushed.
3. Open the downloaded update ZIP and extract its contents directly INTO the existing 350 Words project directory, the one that contains hugo.toml, content, layouts and the two 350w batch files. Merge directories and accept file replacements. Do not extract into a nested "350words-update" directory. The ZIP contains only new or modified source files. Do not delete the existing project.
4. If present, rename the generated public folder to public-old outside the project (or delete public only if you know it contains generated output and no original files). Hugo recreates public. This removes old preview pages left behind by previously deleted posts. Do not delete content, .git, static, go.mod or go.sum.
5. Double-click 350w-serve.bat, or open a terminal in the project and enter:

       hugo server

   Browse http://localhost:1313. Check the home page, Archive, About, RSS and Random article in the footer. The browser will choose a different published article from the current one.
6. Stop the preview server. If happy, run the existing 350w-push.bat. It builds the site and pushes the source changes to your existing repository. No changes to the Cloudflare build configuration are needed for the source overlay. Allow your normal deployment to complete, then check https://350words.com.

## What is changed

- The home page renders the newest dated published post in full, followed by the five next most recent posts. The article's Permalink goes to its original post URL.
- The introductory home-page text moves, unchanged in substance, to content/about.md.
- Archive retains /posts/ and lists every published article by year; each row contains the date and title.
- The article template shows an Australian style date and Hugo's calculated word count. The word count is computed, not stored in front matter.
- The masthead and footer provide simple text navigation. No sidebar is needed.
- Typography and palette are in assets/css/350words.css. Body copy is Georgia with serif fallbacks; site name, navigation and metadata use system monospace fonts. There are no downloaded fonts or visible decorative images.
- The original book.png remains the favicon; it is not replaced by this ZIP.
- The random feature uses a versioned JSON list Hugo creates at build time, and the small static/js/350words-random.js script. Only posts included in that build are eligible. The newest post on the home page and the current article on an article page are excluded. With JavaScript disabled the random link is hidden; the archive still works. If the lookup fails, it opens the archive instead. There is no third-party service, storage or tracking.
- The existing Ed feed remains available at /index.xml, with article URLs and the feed format unchanged.

## One existing content issue

Your most recent post, 'What has to happen?', dated 19 December 2026, contains headings only, and its front matter says draft: false. Therefore the new home page will initially show that 42-word outline. I preserved it. If it is unfinished, open content/posts/2026-12-19 What has to happen.md and change draft: false to draft: true. The previous completed post will automatically appear, and the outline will disappear from the archive, feed and random list.

## Optional housekeeping

The original project includes themes/hugo-simple as a Git submodule. Hugo is configured to use Ed, so it is not involved in the new presentation. I left it untouched; removing a Git submodule is a separate repository change. The old layouts/partials/sidebar.html, sidebar-toc.html, hypothesis.html and post-meta/date.html are also unused by the replacement layouts, but can safely be left in place. Do not delete unrelated files just to install the update.

## Testing

The supplied source plus this update built successfully using Hugo 0.170.1 and the Ed 0.9.0 release. A local copy of the Ed module and its original dependency source was used for the test because the sandbox's Git TLS certificate rejected the remote connection. The ZIP has no local replacement paths or test dependencies. Desktop and mobile layouts, navigation, article word count, archive, About, the random selection and the no-JavaScript experience were browser-tested. The original Git, Cloudflare deployment and Windows batch scripts were not executed here.
