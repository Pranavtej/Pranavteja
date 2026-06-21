import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default function PostCard({ post }: { post: any }) {
  return (
    <article className="flex flex-col gap-2">
      <time className="text-sm text-zinc-500">
        {formatDate(post.publishedAt)}
      </time>
      <h2 className="text-xl font-semibold text-zinc-800">
        <Link
          href={`/blog/${post.slug}`}
          className="hover:text-blue-600 transition-colors"
        >
          {post.title}
        </Link>
      </h2>
      <p className="text-zinc-600">{post.summary}</p>
    </article>
  );
}
