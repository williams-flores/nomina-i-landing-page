# GEMINI.md

## Project Overview

This project is a modern, responsive landing page for a product called **NOMINAI**, an intelligent payroll automation tool. The application is built using the Next.js framework with TypeScript, and it is styled with Tailwind CSS.

The main purpose of the landing page is to introduce NOMINAI's features, showcase a preview of the application's UI, and capture potential user interest through a waitlist signup form.

### Key Technologies

*   **Framework:** Next.js (v16+)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS (v4+)
*   **UI Components:** Radix UI primitives and custom-built React components.
*   **API:** Next.js API Routes.
*   **Email:** Resend for transactional emails (waitlist confirmation).
*   **Analytics:** Vercel Analytics.

### Architecture

The project follows the standard Next.js App Router structure:

*   `app/`: Contains the main application logic, including pages, layouts, and API routes.
*   `app/page.tsx`: The main entry point for the landing page, composing several sections.
*   `app/layout.tsx`: The root layout, which sets up the global styles, fonts, and metadata.
*   `app/api/`: Contains server-side API endpoints. The `waitlist/route.ts` handles the logic for adding users to the waitlist.
*   `components/`: A directory for reusable React components used across the application. This includes both UI elements (`ui/`) and larger page sections (`hero-section.tsx`, `info-section.tsx`, etc.).
*   `public/`: Stores static assets like images and icons.
*   `lib/`: Contains utility functions.

## Building and Running

The project uses `pnpm` as the package manager (inferred from `pnpm-lock.yaml`).

### Development

To run the development server:

```bash
pnpm install
pnpm dev
```

The application will be available at `http://localhost:3000`.

### Production Build

To build the application for production:

```bash
pnpm build
```

To start the production server:

```bash
pnpm start
```

### Linting

To check for code style and potential errors:

```bash
pnpm lint
```

## Development Conventions

*   **Styling:** The project uses Tailwind CSS for styling. Utility classes are preferred, and `clsx` or `tailwind-merge` are likely used for constructing class names conditionally.
*   **Components:** Components are organized in the `components` directory. Smaller, reusable UI primitives are located in `components/ui`, following the `shadcn/ui` convention. Larger, page-specific sections are top-level components.
*   **API:** Server-side logic is handled through Next.js API Routes within the `app/api` directory.
*   **Environment Variables:** The application uses environment variables for sensitive information like API keys (e.g., `RESEND_API_KEY`). A `.env.local` file should be created for local development.
*   **Error Handling:** The `next.config.mjs` is configured with `typescript: { ignoreBuildErrors: true }`, which means TypeScript errors will not block the production build. This should be used with caution.
