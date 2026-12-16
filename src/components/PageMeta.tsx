import { useEffect } from "react"
import { company } from "../data/company"

type PageMetaProps = {
  title: string
  description: string
  path?: string
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement("meta")
    document.head.appendChild(el)
  }
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value)
  }
}

export function PageMeta({ title, description, path = "/" }: PageMetaProps) {
  useEffect(() => {
    document.title = title

    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement("meta")
      meta.setAttribute("name", "description")
      document.head.appendChild(meta)
    }
    meta.setAttribute("content", description)

    const url = `${company.website.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`

    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title })
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    })
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: url })
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: `${company.website.replace(/\/$/, "")}/og-default.png`,
    })
    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    })
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title })
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    })
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: `${company.website.replace(/\/$/, "")}/og-default.png`,
    })

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!link) {
      link = document.createElement("link")
      link.setAttribute("rel", "canonical")
      document.head.appendChild(link)
    }
    link.setAttribute("href", url)
  }, [title, description, path])

  return null
}
