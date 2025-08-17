import { createClient } from 'next-sanity';
import imageUrlBuilder from '@sanity/image-url';

// Only include the token in server-side environments
const token = typeof window === 'undefined' ? process.env.SANITY_API_READ_TOKEN : undefined;

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'qf7ry434';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

// Client-side configuration
export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2023-08-01',
  useCdn: process.env.NODE_ENV === 'production',
  token, // Only defined server-side
  perspective: 'published',
  stega: {
    enabled: process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview',
  },
  // Configure CORS and API host
  withCredentials: false,
  ignoreBrowserTokenWarning: true,
  apiHost: 'https://qf7ry434.api.sanity.io',
});

// Image URL builder
export const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
  if (!source) return '';
  return builder.image(source).url();
}

// Helper to create a preview client
export function getClient(preview = false) {
  if (preview) {
    return client.withConfig({
      token: process.env.SANITY_API_READ_TOKEN,
      perspective: 'previewDrafts',
      useCdn: false,
    });
  }
  return client;
}
