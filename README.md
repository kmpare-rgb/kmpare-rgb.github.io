# Kalen Pare · Engineering portfolio

[View the portfolio](https://kmpare-rgb.github.io/) · [Edit the projects](public/work)

## Editing a project on GitHub

1. Open a numbered folder in [public/work](public/work) and click its README.md.
2. Choose the pencil icon. Edit the story from top to bottom, then preview it.
3. Move an image or clip by cutting its entire line and pasting it after the paragraph it illustrates. Give each item its own line. Add a blank line between paragraphs.
4. Commit the change. Updates to main build and publish automatically via GitHub Pages.

The first image sets the cover on Home and Projects. The short paragraph above it supplies the card summary and the default introduction on the project page.

### Short projects and reports

For a quick project page, add `layout: brief` inside the header. After the cover, add `## Highlights` and a few bullets. You can stop there. For example:

```md
---
layout: brief
category: Personal project
tools: SolidWorks, 3D printing
---

# Internal cycloidal actuator

I fit the gearbox inside a brushless motor to shorten a robotic joint.

![Assembled actuator](actuator.webp)

## Highlights

- **15:1 reduction** Two discs run 180° out of phase to balance the rotating mass.
- **55 mm long** Stock pins kept the assembly above my 50 mm target.

![Gearbox inside the stator](section.webp)
```

An optional sentence above the bullets replaces the introduction on the detail page only. Images and clips under Highlights appear first in the gallery in the order you list them. Put your best view first. The gallery also includes the cover, plus all media from the notes on brief projects. Each file appears once in the gallery.

Any extra `##` sections on a brief project open under **Design notes**. For a full report like the framing nailer, omit `layout: brief` and include at least three populated `##` sections after the highlights. The report stays open below the overview.

Use `###` for a subsection, `####` for a smaller heading and `- ` for bullets. In the report use `*italics*`, `**bold**`, `***bold italics***`, inline code or `[link text](URL)`. Link to another project with `/projects/its-slug/`. Standalone prompts like `[Add test results]` stay in the Markdown until you replace them. The site hides these prompts and any empty headings.

### Example

```md
### Capability Experiments

#### Checking the grip

[Describe your test setup.]

- [State the load and offset.]
- [Describe how you detected slip.]

![Gripper mounted in the test fixture](fixture.webp)

#### Testing the revised gripper

[Explain the change you made after the trial.]

[Watch the second pickup test](pickup.mp4)
```

Upload media to the same folder using **Add file → Upload files**. Match spelling and capitalization exactly. Use simple filenames with hyphens. In brief projects, the next paragraph after a photo starts a new row.

### Previewing photo sizes and crops

Add `?crop` to the end of a page URL, before any # section link. Start with [Projects](https://kmpare-rgb.github.io/projects/?crop), [Home](https://kmpare-rgb.github.io/?crop) or the [framing nailer](https://kmpare-rgb.github.io/projects/robotic-framing-nailer/?crop).

- On Home and Projects, adjust the cover width, height and crop position. Both cards share the saved settings.
- Choose **Resize project photos** or open a project with `?crop`. Select a photo, adjust its width as a percentage of its column and choose a height. **Auto height** keeps the original proportions. A fixed height crops to fill the frame. The full photo still opens on click outside preview.
- Select **Match widths** to apply the selected width to other photos in the same gallery, row or stack. **Done** hides the panel. Select any photo to reopen it.
- Before reloading or leaving the page, choose **Copy settings** and **Edit README**. Paste the lines inside the header below `tools`, replacing matching keys, then commit. The project photo editor copies all changed photo sizes together. Save cover settings separately. **How to save** shows the exact lines.

For example, these settings keep the lower edge of the cover visible, resize the project card image and give both gallery images equal widths.

```yaml
crop: bottom
size.card: 95% 360px
size.labeledmodules.webp: 85% auto
size.assumptiontest.webp: 85% auto
```

Remove a size line to restore the original layout. Widths range from 10% to 100%. Heights range from 80px to 1200px and are capped on narrow screens. Cover crops also accept `top`, `left`, `right`, `center` or two percentages (horizontal then vertical), such as `50% 80%`.

### Photo layout

In full reports, the photos under each heading share a gallery in the order listed. A new heading or a full-width video ends that group. Text flows beside the photos on desktop and continues across the page below them. On phones, the photos follow the heading. Use descriptive image text for the centered captions.

Inside a brief project's **Design notes**, the space between two image lines controls their layout.

- **Stacked beside the text** — Leave a blank line between the photos. On phones, both photos appear below the text.
- **Side by side below the text** — Put the photos on consecutive lines. They wrap when space is limited.

```md
![Labelled modules](labeledmodules.webp)

![Capability testing](assumptiontest.webp)
```

The text inside image and video links describes the media for accessibility. It also supplies the caption in the overview and report galleries.

Use WebP, JPG, PNG, AVIF or GIF for pictures. An optional smaller copy named `fixture-small.webp` loads inline while the original opens on click. Use an H.264 MP4 or WebM for video. Add a still named `pickup-poster.webp` beside `pickup.mp4` to give the clip a preview. Clips loop muted while visible, with playback controls. Visitors who prefer reduced motion can start them manually. A shared video in the parent folder can be linked with `../framing-test.mp4`.

## Order and new projects

The numeric folder prefix sets the order on Home, Projects and the next-project links. Home always shows the first five. Change only the prefix to reorder without changing a project's URL. To add a project, copy one folder, give it a unique name such as `10-linear-stage`, and update its README and media. The resulting URL ends in `/projects/linear-stage/`.

The content reader in [scripts/projects.mjs](scripts/projects.mjs) supports the Markdown patterns above. The build checks for missing files, missing sections and duplicate URL slugs.

## Other edits

- Replace [the resume PDF](public/Kalen_Pare_Resume.pdf) and [its first-page preview](public/resume-page-1.webp) together. Update the preview version in [the resume page](src/pages/Experience.tsx) to refresh cached images. The build also copies the PDF to the original `/resume.pdf` URL.
- Edit the [profile](src/content/profile.ts), [education](src/content/education.ts), [experience](src/content/experience.ts) and [skills](src/content/skills.ts) separately.
## Contact form

The website uses the email in [profile.ts](src/content/profile.ts). The resume PDF and preview have their own contact details.

1. Confirm that the custom mailbox receives mail. Verify it as a Cloudflare Email Sending destination and onboard the sending domain. Keep the existing mailbox provider’s MX records.
2. Create a Turnstile widget for kalenpare.com and www.kalenpare.com. From the worker directory, run `npx wrangler deploy` and `npx wrangler secret put TURNSTILE_SECRET`. The Worker accepts submissions only after the secret is set.
3. Set the **public** widget key in `.env.production` as `VITE_TURNSTILE_SITE_KEY` and rebuild. Only the direct email link appears when the key is absent. Never put the secret in Vite or GitHub Pages.
4. When updating the contact address, also update the fixed recipient in [contact.mjs](worker/contact.mjs) and redeploy the Worker.

## Local development

Use Node.js 22 or newer. Run `npm ci`, then `npm run dev`. To check the production version, run `npm run build` and `npm run preview`. The GitHub Pages workflow installs dependencies, builds and deploys `dist/` on each push to main.

For custom hosting, set `VITE_BASE_PATH` to the deployment path and `SITE_URL` to the full site root. The build creates a static page for each project so direct links and refreshes work. Setting the site URL also generates a sitemap and canonical links.
