"use client";

import { useMDXComponent } from "next-contentlayer/hooks";
import BlurImage from "@/app/components/blur-image";

const components = {
  img: ({ alt, src, ...props }: any) => (
    <BlurImage
      {...props}
      src={src}
      alt={alt}
      width={1200}
      height={900}
      className="rounded-2xl my-8"
    />
  ),
};

export function MDX({ code }: { code: string }) {
  const Component = useMDXComponent(code);

  return (
    <article className="prose prose-zinc prose-quoteless prose-headings:font-semibold prose-a:text-blue-600 mx-auto max-w-none px-5 sm:px-0">
      <Component components={components} />
    </article>
  );
}
