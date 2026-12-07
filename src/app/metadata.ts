import type { Metadata } from "next";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const canonical = path === "/" ? "/" : path;
  const socialTitle = `${title} | Talbros (Concept)`;

  return {
    title: path === "/" ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Talbros Automotive Components Ltd. concept redesign",
        },
      ],
    },
  };
}
