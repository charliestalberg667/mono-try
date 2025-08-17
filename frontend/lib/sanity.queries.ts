import { groq } from 'next-sanity';
import { client, sanityFetch } from './sanity.client';
import { Post } from '../types/sanity';

export async function getAllPosts(): Promise<Post[]> {
  const query = groq`*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    publishedAt,
    excerpt,
    mainImage,
    "author": author->{
      _id,
      name,
      image,
      "slug": slug.current
    },
    "categories": categories[]->{
      _id,
      title,
      description
    }
  }`;
  
  return client.fetch<Post[]>(query);
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const query = groq`*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    publishedAt,
    body,
    mainImage,
    "author": author->{
      _id,
      name,
      image,
      bio,
      "slug": slug.current
    },
    "categories": categories[]->{
      _id,
      title,
      description
    }
  }`;
  
  return client.fetch<Post>(query, { slug });
}
