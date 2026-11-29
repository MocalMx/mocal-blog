/** Build the JPEG rendition independently of Gatsby's responsive UI images. */
export function getSocialPreviewImage(assetUrl?: string | null): string | null {
  if (!assetUrl?.trim()) return null

  try {
    const url = new URL(assetUrl.trim(), "https://images.ctfassets.net")
    if (url.hostname !== "images.ctfassets.net") return null
    url.protocol = "https:"
    url.search = "fm=jpg&fl=progressive&w=1200&h=630&fit=fill&q=80"
    return url.toString()
  } catch {
    return null
  }
}
