# Sanity Blog Frontend Setup

## Environment Variables

Create a `.env.local` file in the root of the frontend directory with the following variables:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

## Installation

1. Install the required dependencies:

```bash
npm install @sanity/client next-sanity @sanity/image-url @portabletext/react
```

2. Start the development server:

```bash
npm run dev
```

## Development

The frontend is set up to connect to your Sanity backend. Make sure your Sanity development server is running in the parent directory.

## Building for Production

```bash
npm run build
npm start
```
