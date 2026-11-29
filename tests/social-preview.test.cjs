const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const { createRequire } = require("node:module")
const { test } = require("node:test")
const vm = require("node:vm")
const ts = require("typescript")
const React = require("react")
const { renderToStaticMarkup } = require("react-dom/server")
const sharp = require("sharp")

// Exercise the TypeScript sources with the existing compiler and Node test runner.
function loadSource(relativePath) {
  const filename = path.resolve(__dirname, "..", relativePath)
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    fileName: filename,
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React },
  })
  const module = { exports: {} }
  vm.runInThisContext(`(function(require, module, exports) {${outputText}\n})`, {
    filename,
  })(createRequire(filename), module, module.exports)
  return module.exports
}

const { Seo } = loadSource("src/components/seo/Seo.tsx")
const { getSocialPreviewImage } = loadSource("src/utils/socialPreview.ts")
const middleware = loadSource("middleware.ts").default
const baseProps = {
  siteUrl: "https://blog.mocal.com.mx",
  siteName: "Blog de Mocal",
  title: "Guías de Mocal",
  description: "Espacio cuando lo necesitas.",
  pathname: "/articles/guia/",
}

function metadata(props) {
  const html = renderToStaticMarkup(React.createElement(Seo, { ...baseProps, ...props }))
  return Object.fromEntries([...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)]
    .map(([, key, value]) => [key, value.replaceAll("&amp;", "&")]))
}

test("Contentful originals become HTTPS JPEGs without stale transformations", () => {
  for (const origin of ["https:", "http:", ""]) {
    const image = getSocialPreviewImage(`${origin}//images.ctfassets.net/space/cover.webp?w=200&fm=webp`)
    assert.equal(image, "https://images.ctfassets.net/space/cover.webp?fm=jpg&fl=progressive&w=1200&h=630&fit=fill&q=80")
  }
  for (const image of [undefined, null, "", "   ", "https://example.com/cover.jpg", "https://["]) {
    assert.equal(getSocialPreviewImage(image), null)
  }
})

test("home and missing article covers share an absolute branded fallback", () => {
  for (const type of ["website", "article"]) {
    const tags = metadata({ type, image: getSocialPreviewImage(null), noindex: true })
    assert.equal(tags["og:image"], `${baseProps.siteUrl}/og-image.jpg`)
    assert.equal(tags["og:image:secure_url"], tags["og:image"])
    assert.equal(tags["twitter:image"], tags["og:image"])
    assert.equal(tags["og:image:type"], "image/jpeg")
    assert.equal(tags["og:image:width"], "1200")
    assert.equal(tags["og:image:height"], "630")
    assert.equal(tags["og:image:alt"], baseProps.title)
    assert.equal(tags["twitter:image:alt"], baseProps.title)
    assert.equal(tags["og:locale"], "es_MX")
    assert.equal(tags["og:url"], `${baseProps.siteUrl}${baseProps.pathname}`)
    assert.equal(tags.robots, "noindex, nofollow")
    assert.equal(tags["article:published_time"], undefined)
  }
})

test("article metadata includes raw timestamps, section and accessible cover text", () => {
  const props = {
    type: "article",
    image: getSocialPreviewImage("//images.ctfassets.net/space/cover.png"),
    imageAlt: "Consultorio en México",
    publishedTime: "2026-11-26T12:00:00.000Z",
    modifiedTime: "2026-11-28T12:00:00.000Z",
    section: "Guías",
  }
  const tags = metadata(props)
  assert.equal(tags["og:image"], props.image)
  assert.equal(tags["og:image:alt"], props.imageAlt)
  assert.equal(tags["twitter:image:alt"], props.imageAlt)
  assert.equal(tags["article:published_time"], props.publishedTime)
  assert.equal(tags["article:modified_time"], props.modifiedTime)
  assert.equal(tags["article:section"], props.section)
  const website = metadata({ ...props, type: "website" })
  assert.equal(website["article:published_time"], undefined)
  assert.equal(website["article:modified_time"], undefined)
  assert.equal(website["article:section"], undefined)
})

test("all social crawlers bypass non-MX geo restriction on home, articles and images", () => {
  for (const bot of ["WhatsApp/2.23.20.76 A", "facebookexternalhit", "facebot", "Twitterbot", "LinkedInBot", "Slackbot-LinkExpanding", "TelegramBot", "Discordbot", "Pinterestbot", "OpenGraph"]) {
    for (const pathname of ["/", "/articles/guia/", "/og-image.jpg"]) {
      const response = middleware(new Request(`${baseProps.siteUrl}${pathname}`, {
        headers: { "user-agent": bot, "x-vercel-ip-country": "US" },
      }))
      assert.equal(response.headers.get("x-middleware-next"), "1", `${bot} ${pathname}`)
      assert.equal(response.headers.get("x-middleware-rewrite"), null)
    }
  }
})

test("human geo restriction, missing country and public error pages keep their behavior", () => {
  for (const country of ["MX", ""]) {
    assert.equal(middleware(new Request(baseProps.siteUrl, {
      headers: { "x-vercel-ip-country": country },
    })).headers.get("x-middleware-next"), "1")
  }
  const headers = { "user-agent": "Mozilla/5.0", "x-vercel-ip-country": "US" }
  assert.equal(middleware(new Request(baseProps.siteUrl, { headers }))
    .headers.get("x-middleware-rewrite"), `${baseProps.siteUrl}/no-disponible/`)
  for (const pathname of ["/og-image.jpg", "/404/", "/no-disponible/"]) {
    assert.equal(middleware(new Request(`${baseProps.siteUrl}${pathname}`, { headers }))
      .headers.get("x-middleware-next"), "1")
  }
})

test("branded fallback is a progressive 1200 by 630 JPEG below 300 KB", async () => {
  const file = path.resolve(__dirname, "../static/og-image.jpg")
  const image = await sharp(file).metadata()
  assert.equal(image.format, "jpeg")
  assert.equal(image.width, 1200)
  assert.equal(image.height, 630)
  assert.equal(image.isProgressive, true)
  assert.ok(fs.statSync(file).size < 300_000)
})
