import * as React from "react"

type SeoProps = {
  siteUrl: string
  siteName: string
  title: string
  description: string
  pathname: string
  image?: string | null
  imageAlt?: string | null
  imageType?: string
  publishedTime?: string | null
  modifiedTime?: string | null
  section?: string | null
  keywords?: string[] | null
  type?: "website" | "article"
  noindex?: boolean
  imageWidth?: number
  imageHeight?: number
  /** Schema.org object for this page. */
  jsonLd?: object
}

function toAbsoluteUrl(siteUrl: string, maybeRelativeUrl: string) {
  try {
    return new URL(maybeRelativeUrl, siteUrl).toString()
  } catch {
    return maybeRelativeUrl
  }
}

export function Seo({
  siteUrl,
  siteName,
  title,
  description,
  pathname,
  image,
  imageAlt,
  imageType = "image/jpeg",
  publishedTime,
  modifiedTime,
  section,
  keywords,
  type = "website",
  noindex,
  imageWidth = 1200,
  imageHeight = 630,
  jsonLd,
}: SeoProps) {
  const canonical = toAbsoluteUrl(siteUrl, pathname)
  const ogImage = toAbsoluteUrl(siteUrl, image?.trim() || "/og-image.jpg")
  const ogImageAlt = imageAlt?.trim() || title
  const hasKeywords = (keywords?.length ?? 0) > 0

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {hasKeywords ? <meta name="keywords" content={keywords!.join(", ")} /> : null}

      <link rel="canonical" href={canonical} />
      <meta property="og:locale" content="es_MX" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content={imageType} />
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />
      <meta property="og:image:alt" content={ogImageAlt} />

      {type === "article" ? (
        <>
          {publishedTime ? <meta property="article:published_time" content={publishedTime} /> : null}
          {modifiedTime ? <meta property="article:modified_time" content={modifiedTime} /> : null}
          {section ? <meta property="article:section" content={section} /> : null}
        </>
      ) : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}

      {jsonLd ? (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, "\\u003c")}
        </script>
      ) : null}
    </>
  )
}

