type ArticleSchemaInput = {
  siteUrl: string
  pathname: string
  title: string
  description: string
  image?: string | null
  publishedTime?: string | null
  modifiedTime?: string | null
  authorName?: string | null
}

const PUBLISHER = {
  "@type": "Organization",
  name: "Mocal",
  url: "https://www.mocal.com.mx/",
  logo: "https://www.mocal.com.mx/mocal-logo.png",
}

/** Schema.org BlogPosting for an article page. */
export function getArticleSchema({
  siteUrl,
  pathname,
  title,
  description,
  image,
  publishedTime,
  modifiedTime,
  authorName,
}: ArticleSchemaInput) {
  const url = new URL(pathname, siteUrl).toString()

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    inLanguage: "es-MX",
    image: [new URL(image || "/og-image.jpg", siteUrl).toString()],
    ...(publishedTime ? { datePublished: publishedTime } : {}),
    ...(modifiedTime ? { dateModified: modifiedTime } : {}),
    author: authorName ? { "@type": "Person", name: authorName } : PUBLISHER,
    publisher: PUBLISHER,
  }
}
