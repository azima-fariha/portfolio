# Azima Islam Fariha — Portfolio

Personal portfolio site: bento-style homepage (live GitHub panel, skills, featured
projects, experience, contact), with each project linking to a Lab Notebook–style
case-study page, and a full résumé page with CV download.

Built with Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, MDX project
write-ups (`src/content/projects/*.mdx`), and the GitHub API for live repo stats.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

- **Profile, skills, experience, education, certifications**: `src/lib/data.ts`
- **Projects (case studies)**: add/edit `.mdx` files in `src/content/projects/`
  (frontmatter: `title`, `slug`, `summary`, `period`, `role`, `tags`, `repo`,
  `proprietary`, `featured`, `order`)
- **Résumé PDF**: replace `public/Azima-Islam-Fariha-CV.pdf` and keep the filename
  in sync with `profile.resumeFile` in `src/lib/data.ts`

## Live GitHub panel

Works out of the box using the public GitHub REST API (top repos by stars, no auth).
To enable **pinned repos** and the **contribution-calendar heatmap**, copy
`.env.local.example` to `.env.local` and set `GITHUB_TOKEN` to a GitHub personal
access token (classic, no scopes needed — it only reads public data).

## Deploying

Push to GitHub and import the repo on [Vercel](https://vercel.com/new) — zero config
needed. Add `GITHUB_TOKEN` as an environment variable there too if you want the
pinned-repos/contribution-graph feature in production.
