# Kodel

[![Kodel screenshot](./image.png)](https://kodel.no/)

A personal frontend development portfolio built as part of my final portfolio assignment at Noroff School of Technology and Digital Media.

## About the project

I wanted to create a portfolio that reflects both my technical development and my interest in design and user experience.

Revisiting previous projects gave me an opportunity to reconsider earlier decisions, respond to feedback and apply knowledge gained throughout my studies.

Each project is presented through an individual case study, including the original challenges, technical solutions, improvements and reflections on the development process.

## Selected projects

### Found

An online store built with React and TypeScript.

I revisited the product search experience, introduced sorting and improved how user preferences are preserved when navigating between pages.

- [Project presentation](https://kodel.no/projects/found)
- [GitHub repository](https://github.com/annikaeld/Found)

### Bidora

An online auction platform built with vanilla JavaScript, Tailwind CSS and the Noroff Auction House API.

I fixed a search issue that made active listings disappear when visitors changed the sort order. I also made the minimum bid visible and adjusted the layout to handle long titles and missing images.

- [Project presentation](https://kodel.no/projects/bidora)
- [GitHub repository](https://github.com/annikaeld/Bidora)

### STOKK

A website for my local climbing club, built using headless WordPress.

I revisited the navigation, responsive layout and visual presentation to improve usability and accessibility.

- [Project presentation](https://kodel.no/projects/stokk)
- [GitHub repository](https://github.com/annikaeld/STOKK)

## Features

- Responsive design
- Individual project pages
- Interactive before-and-after image comparisons
- Touch and swipe navigation between selected projects
- Responsive navigation menu
- Contact form with client-side validation
- Character counter and submission feedback
- Back-to-top navigation

## Tech stack

- React
- TypeScript
- Vite
- React Router
- CSS and CSS Modules
- React Hook Form
- Zod
- Formspree
- Lucide React
- Fontsource

## Project structure

The portfolio is organised into reusable components, pages and project data.

Project information is stored in `src/data/projects.ts` and shared between the homepage and individual project pages. This allows new projects to be added without creating separate page components for each project.

The image comparison component uses the native HTML dialog element to display before-and-after images.

Global CSS variables are used to maintain consistency across typography, colours and spacing, while CSS Modules provide locally scoped styling for individual components.

## Getting started

### Prerequisites

- Node.js 22.12 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/annikaeld/kodel.git
```

Navigate to the project directory:

```bash
cd kodel
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided in the terminal.

### Available scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the development server             |
| `npm run build`   | Type-check and create a production build |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Check the code using ESLint              |

## Testing

The following features can be tested manually:

- Navigation between the homepage and individual project pages.
- Responsive layouts across different screen sizes.
- Touch and swipe navigation on mobile devices.
- Before-and-after image comparisons.
- Keyboard navigation and focus behaviour.
- Contact form validation and error messages.
- Character counter and maximum message length.
- Form submission and confirmation feedback.

The contact form uses Formspree to deliver messages. Anyone cloning the repository should replace the Formspree form ID in `Contact.tsx` with their own before testing submissions.

## Deployment

The portfolio is deployed on Vercel.

Client-side routing is supported through the configuration in `vercel.json`, allowing direct access to individual project pages.

## Author

Annika Eldøy

- [Portfolio](https://kodel.no/)
- [GitHub](https://github.com/annikaeld)
