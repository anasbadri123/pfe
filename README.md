# PFE Project - Front-end

This is a [Next.js](https://nextjs.org) project with TypeScript, Tailwind CSS v4, and shadcn/ui components.

## Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory (optional):
   ```env
   # NEXT_PUBLIC_API_URL=http://localhost:3001/api
   # NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

- `src/app/` - Next.js App Router pages and layouts
- `src/components/` - React components including UI components
- `src/contexts/` - React context providers
- `src/styles/` - Global styles and Tailwind configuration
- `src/lib/` - Utility functions and helpers

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Radix UI** - Accessible component primitives
- **shadcn/ui** - UI component library
- **next-themes** - Theme management
- **Recharts** - Charting library
- **Lucide React** - Icons

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
