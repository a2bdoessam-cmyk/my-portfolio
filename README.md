# Abdulrahman Essam Portfolio

Premium modern portfolio website for Abdulrahman Essam, Data Analyst & Business Intelligence Specialist.

## Stack

- Next.js
- React
- Tailwind CSS
- Framer Motion
- Three.js via React Three Fiber
- Lucide icons

## Run Locally

Install Node.js first, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content

- Resume: `public/resume.pdf`
- Profile image: `public/images/abdulrahman-essam.jpg`
- Logo and platform icons: `public/icons`
- Intro video: `public/video/video.mp4`
- Project screenshots: `public/projects`
- Certificates: `public/certificates`

Most portfolio text, project data, services, skills, and social links are in `components/premium-portfolio.tsx`.

## How To Add Content Later

### Add a project

1. Put the project screenshot in `public/projects`.
2. Open `components/premium-portfolio.tsx`.
3. Add a new object inside the `projects` array:

```ts
{
  title: "Project Name",
  description: "Short business-focused description.",
  tools: ["Power BI", "DAX", "SQL"],
  insights: ["KPI tracking", "Trend analysis", "Executive reporting"],
  images: ["/projects/your-image.jpg"],
  github: "https://github.com/your-repo",
  demo: "#contact"
}
```

### Add a certificate

1. Put the certificate image in `public/certificates`.
2. Add its path to the `certificates` array:

```ts
"/certificates/certificate-6.jpg"
```

### Deploy to GitHub and Vercel

- Keep assets inside `public` so Vercel can serve them correctly.
- Do not upload `node_modules`, `.next`, `.env`, or `.vercel`; they are already ignored.
- Run `npm run build` before deploying to catch TypeScript or Next.js errors.
