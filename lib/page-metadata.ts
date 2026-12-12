import type { Metadata } from "next";

const siteName = "Clientoza Digital";
const defaultImage = {
  url: "/og-clientoza.png",
  width: 1200,
  height: 630,
  alt: "Clientoza Digital — One place. Every digital solution.",
};

/** Next.js replaces nested metadata, so each page needs a complete social card. */
export function withPageMetadata(metadata: Metadata): Metadata {
  const canonical = metadata.alternates?.canonical;
  const title = typeof metadata.title === "string"
    ? `${metadata.title} | ${siteName}`
    : metadata.title && "absolute" in metadata.title
      ? metadata.title.absolute
      : siteName;
  const openGraph = {
    type: "website" as const,
    siteName,
    title,
    description: metadata.description || undefined,
    url: canonical && typeof canonical === "object" && "url" in canonical
      ? canonical.url
      : canonical || undefined,
    images: [defaultImage],
    ...metadata.openGraph,
  };

  return {
    ...metadata,
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: openGraph.title,
      description: openGraph.description,
      images: openGraph.images,
      ...metadata.twitter,
    },
  };
}
