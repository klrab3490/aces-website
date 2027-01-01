# CSE Department Website

Welcome to the CSE Department website developed by Rahul A B! This website is built using the Next.js framework and incorporates various technologies such as Tailwind CSS, Swipe.js, and more. This README provides an overview of the project structure, dependencies, and instructions for running and deploying the website.

## Table of Contents

- [Project Structure](#project-structure)
- [Dependencies](#dependencies)
- [Getting Started With Next.js](#getting-started-with-nextjs)
- [Deploy on Vercel](#deploy-on-vercel)
- [Tailwind CSS](#tailwind-css)
- [Contributing](#contributing)

## Project Structure

The project structure is organized as follows:

- **app/**: Contains Next.js pages for different routes.
- **components/**: Reusable React components used across the website.
- **styles/**: CSS styles, with Tailwind CSS integrated.
- **public/**: Static assets like images and fonts.

## Dependencies

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack) with React 19
- [Tailwind CSS](https://tailwindcss.com/) v4
- [shadcn/ui](https://ui.shadcn.com/) components (built on [Base UI](https://base-ui.com/)) and [Lucide](https://lucide.dev/) icons
- [Motion](https://motion.dev/) for animation
- [next-themes](https://github.com/pacocoursey/next-themes) for light/dark mode
- [Swiper](https://swiperjs.com/) carousels and [React Icons](https://react-icons.github.io/react-icons/) brand icons

## Getting Started With Next.js

Step 1 : **Install [Node JS](https://nodejs.org/en)** 

Step 2 : **Install [pnpm](https://pnpm.io/installation) and the dependencies.**

```bash
pnpm install
```

Step 3 : Run the development server:

```bash
pnpm dev
```

Step 4 : Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Step 5 : You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

Step 6 : **Upload code to your Github profile as a repository.**

### Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!


## Content manager (desktop app)

Site content (events, projects, team, faculty, clubs, achievements, stats) lives in a Supabase database
and is edited with **ACES Manager**, a desktop app in `apps/desktop`. Only emails an admin has added can
sign in; changes appear on the website within a minute.

1. Copy `.env.example` to `.env.local` and fill in the Supabase URL and publishable key.
2. `pnpm install`, then `pnpm desktop` to run the app, or see `apps/desktop/README.md` to build it.
3. The website needs the same `NEXT_PUBLIC_SUPABASE_*` variables in Vercel.

## Tailwind CSS

This project is built with [Tailwind CSS](https://tailwindcss.com/), a utility-first CSS framework. Tailwind CSS allows you to quickly build modern and responsive user interfaces by providing low-level utility classes that can be composed to create complex designs.

## Contributing
- If you'd like to contribute to the project, please contact Mr. Rahul A B
    - [Whatsapp](https://wa.me/7994542331?text=Hi)
    - [Instagram](https://www.instagram.com/direct/t/110676937217915)
- Alternatively, you can fork this repository, make changes, and commit back. If I find that the feature is needed, I will update the code on the college website.


## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.