import { createClient } from 'next-sanity';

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
});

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

// Image URL builder
import imageUrlBuilder from '@sanity/image-url';
const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
  if (!source) return '';
  return builder.image(source).url();
}

// Client-side fetch helper
export async function sanityFetch<T = any>(query: string, params: Record<string, any> = {}): Promise<T> {
  try {
    const response = await fetch('/api/sanity', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, params }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to fetch from Sanity');
    }

    return await response.json();
  } catch (error) {
    console.error('Sanity fetch error:', error);
    throw error;
  }
}
