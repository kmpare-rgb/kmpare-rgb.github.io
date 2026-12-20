# Kalen Pare · Engineering portfolio

[View the portfolio](https://kmpare-rgb.github.io/) · [Edit the projects](public/work)

## Editing a project on GitHub

1. Open a numbered folder in [public/work](public/work) and click its README.md.
2. Choose the pencil icon. Edit the story from top to bottom, then preview it.
3. Move an image or clip by cutting its entire line and pasting it after the paragraph it illustrates. Give each item its own line. Add a blank line between paragraphs.
4. Commit the change. Updates to main build and publish automatically via GitHub Pages.

The first image appears beside the title and on the project card. The short paragraph above it supplies the summary for both. Keep the three headings that start with `##`. Use `###` for a subsection and `- ` for bullets. Replace bracketed writing prompts with your own words. They appear on the live site until you replace them.

### Example

```md
### Checking the grip

[Describe your test setup.]

- [State the load and offset.]
- [Describe how you detected slip.]

![Gripper mounted in the test fixture](fixture.webp)

[Explain the change you made after the trial.]

[Watch the second pickup test](pickup.mp4)
```

Upload media to the same folder using **Add file → Upload files**. Match spelling and capitalization exactly. Use simple filenames with hyphens. The next paragraph after a photo starts a new row.

### Adjusting a project cover

Open the [Projects crop preview](https://kmpare-rgb.github.io/projects/?crop) or [Home crop preview](https://kmpare-rgb.github.io/?crop). Move the slider to keep the part of the photo you want in view. Select the displayed line to copy it. Open the project README from the preview, add or replace the line below `tools` inside the header, and commit. The slider only changes your preview.

You can also type `crop: bottom` to keep the lower edge visible, as in the [framing nailer](public/work/01-robotic-framing-nailer/README.md). Other options are `top`, `left`, `right` and `center` (the default). For fine control, `crop: 50% 80%` sets the horizontal position first and vertical position second. Both cards use the same setting. The project detail page always shows the complete photo.

### Photo layout

One photo sits beside its text on desktop. For two photos, the space between the image lines controls the layout.

- **Stacked beside the text** — Leave a blank line between the photos, as in [Function & Risk Breakdown](public/work/01-robotic-framing-nailer/README.md#function--risk-breakdown). On phones, both photos appear below the text.
- **Side by side below the text** — Put the photos on consecutive lines. They wrap when space is limited.

```md
![Labelled modules](labeledmodules.webp)

![Capability testing](assumptiontest.webp)
```

The text inside image and video links describes the media for accessibility. It never appears as a caption.

Use WebP, JPG, PNG, AVIF or GIF for pictures. An optional smaller copy named `fixture-small.webp` loads inline while the original opens on click. Use an H.264 MP4 or WebM for video. Add a still named `pickup-poster.webp` beside `pickup.mp4` to give the clip a preview. Clips loop muted while visible, with playback controls. Visitors who prefer reduced motion can start them manually. The first two projects share [one video](public/work/framing-test.mp4) using `../framing-test.mp4`.

## Order and new projects

The numeric folder prefix sets the order on Home, Projects and the next-project links. Home always shows the first five. Change only the prefix to reorder without changing a project's URL. To add a project, copy one folder, give it a unique name such as `10-linear-stage`, and update its README and media. The resulting URL ends in `/projects/linear-stage/`.

The content reader in [scripts/projects.mjs](scripts/projects.mjs) supports the Markdown patterns above. The build checks for missing files, missing sections and duplicate URL slugs.

## Other edits

- Replace [the résumé PDF](public/resume.pdf) and [its first-page preview](public/resume-page-1.webp) together.
- Edit the [profile](src/content/profile.ts), [education](src/content/education.ts), [experience](src/content/experience.ts) and [skills](src/content/skills.ts) separately.
- The contact form is disabled. The direct email link works.

## Local development

Use Node.js 22 or newer. Run `npm ci`, then `npm run dev`. To check the production version, run `npm run build` and `npm run preview`. The GitHub Pages workflow installs dependencies, builds and deploys `dist/` on each push to main.

For custom hosting, set `VITE_BASE_PATH` to the deployment path and `SITE_URL` to the full site root. The build creates a static page for each project so direct links and refreshes work. Setting the site URL also generates a sitemap and canonical links.
