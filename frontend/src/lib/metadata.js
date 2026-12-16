export function pageMetadata(
  title,
  description,
  path,
  image = "/opengraph-image",
) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | MyStay`,
      description,
      url: path,
      siteName: "MyStay",
      locale: "vi_VN",
      type: "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | MyStay`,
      description,
      images: [image],
    },
  };
}
