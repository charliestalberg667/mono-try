import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText } from '@portabletext/react';
import { getPostBySlug } from "@/lib/sanity.queries";
import { urlFor } from "@/lib/sanity.config";

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto py-12 px-4">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
        <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300 text-sm mb-6">
          <time dateTime={post.publishedAt}>
            {new Date(post.publishedAt).toLocaleDateString()}
          </time>
          {post.author && (
            <div className="flex items-center gap-2">
              {post.author.image && (
                <div className="w-6 h-6 relative rounded-full overflow-hidden">
                  <Image
                    src={urlFor(post.author.image)}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <span>by {post.author.name}</span>
            </div>
          )}
        </div>
        {post.mainImage && (
          <div className="relative h-96 mb-8 rounded-lg overflow-hidden">
            <Image
              src={urlFor(post.mainImage)}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
      </header>

      <div className="prose dark:prose-invert max-w-none">
        {post.body && <PortableText value={post.body} />}
      </div>

      {post.categories && post.categories.length > 0 && (
        <div className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-800">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
            Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <span
                key={category._id}
                className="px-3 py-1 text-sm rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
              >
                {category.title}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
