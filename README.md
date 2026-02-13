# Isaac Hamblin Portfolio (Astro)

Single-page, space-themed computer engineering portfolio built with Astro.

## Stack

- Astro
- TypeScript (strict)
- Markdown content collection for projects
- Custom CSS design system (tokens + global styles)

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run check
npm run build
npm run preview
```

## Project structure

- `src/pages/index.astro`: single-page composition in this order: Hero, About, Skills, Projects, Contact
- `src/content/config.ts`: content schema for project entries
- `src/content/projects/*.md`: one markdown file per project
- `public/images/projects/`: project images referenced by frontmatter
- `src/components/ProjectModal.astro`: modal view for expanded project details
- `src/styles/tokens.css`: design variables
- `src/styles/global.css`: global and component-level styles

## Add a new project

1. Add an image file to `public/images/projects/`.
2. Create a new markdown file in `src/content/projects/`.
3. Use this required frontmatter schema:

```yaml
title: My Project
summary: One concise summary sentence.
tech:
  - TypeScript
  - Astro
images:
  - src: /images/projects/my-project-image-1.svg
    alt: Accessible description of the first project image.
  - src: /images/projects/my-project-image-2.svg
    alt: Accessible description of the second project image.
repoUrl: https://github.com/your-username/my-project
liveUrl: https://example.com/my-project
order: 4
```

4. Write detailed body content under the frontmatter. This body is shown in the project modal.
5. Run `npm run check` and `npm run build`.

Notes:
- `repoUrl` and `liveUrl` are optional.
- `repoUrl` and `liveUrl` accept either a real `http(s)` URL or placeholders like `private` / `none`.
- Buttons render only when the value is a valid `http(s)` URL.
- `order` controls card sorting in ascending order.
- The first item in `images` is used as the project card cover image.

## Replace LinkedIn placeholder

- Edit `src/components/ContactSection.astro`.
- Replace `https://www.linkedin.com/in/YOUR_HANDLE` with your real profile URL.

## Cloudflare Pages deployment

1. Push this repo to GitHub.
2. In Cloudflare Pages, create a new project and connect the repository.
3. Use build settings:
- Build command: `npm run build`
- Build output directory: `dist`
4. Deploy.

Because Astro is configured with `output: 'static'`, no server adapter is required for this version.
