import { experience } from "../data/experience"
import { projects } from "../data/projects"
import { skillCategories } from "../data/skills"
import { githubProfile, linkedinProfile, ownerName, siteOrigin } from "./identity"
import { getProjectRoute, isLanguage, languages, projectPath, type Language } from "./routes"
import { getTranslation } from "./translations"

const SEO_BY_LANGUAGE: Record<Language, { title: string; description: string }> = {
  en: {
    title: "Mohamed Amine Jmal | Backend & AI Engineer",
    description:
      "Backend Engineer specializing in APIs, microservices, and AI-integrated systems using LangGraph, RAG, and FastAPI. Based in Sfax, Tunisia — open to backend/AI engineering roles and select freelance projects.",
  },
  ar: {
    title: "محمد أمين جمل | مهندس Backend وذكاء اصطناعي",
    description:
      "مهندس Backend متخصص في واجهات برمجة التطبيقات والأنظمة المدمجة بالذكاء الاصطناعي، مقيم في صفاقس، تونس. متاح لوظائف Backend والذكاء الاصطناعي ولمشاريع مستقلة مختارة.",
  },
  fr: {
    title: "Mohamed Amine Jmal | Ingénieur Backend & IA | Sfax, Tunisie",
    description:
      "Ingénieur Backend spécialisé en API, microservices et systèmes intégrant l'IA (LangGraph, FastAPI, RAG). Basé à Sfax, Tunisie — également disponible pour la création de sites web et applications sur mesure pour entreprises et particuliers.",
  },
}

const siteName = `${ownerName} Portfolio`
const person = { "@id": `${siteOrigin}/#person` }
const website = { "@id": `${siteOrigin}/#website` }
const socialLocales = { en: "en_US", fr: "fr_FR", ar: "ar_TN" }

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!)
}

function summarize(text: string) {
  if (text.length <= 160) return text
  const boundary = text.lastIndexOf(" ", 159)
  return `${text.slice(0, boundary > 0 ? boundary : 159)}…`
}

export function getPageMetadata(pathname: string) {
  const [, segment, section, projectId] = pathname.replace(/\/$/, "").split("/")
  const language = isLanguage(segment) ? segment : "en"
  const project = section === "projects" ? getProjectRoute(projectId) : undefined
  const isRoot = pathname === "/"
  const t = (key: string) => getTranslation(key, language)
  const title = project ? `${t(project.titleKey)} | ${ownerName}` : SEO_BY_LANGUAGE[language].title
  const description = project ? summarize(t(project.descriptionKey)) : SEO_BY_LANGUAGE[language].description
  const canonical = siteOrigin + (project ? projectPath(language, project.id) : `/${language}`)
  const shareMedia = project?.media.find((media) => media.src === project.shareImage)
  const shareScreenshot = shareMedia?.type === "screenshot" ? shareMedia : undefined
  const image = siteOrigin + (shareScreenshot?.src ?? project?.image ?? "/profile-social.jpg")
  const imageWidth = shareScreenshot?.width ?? project?.imageWidth ?? 800
  const imageHeight = shareScreenshot?.height ?? project?.imageHeight ?? 800
  const alternates: { locale: Language | "x-default"; url: string }[] = languages.map((locale) => ({
    locale,
    url: siteOrigin + (project ? projectPath(locale, project.id) : `/${locale}`),
  }))
  alternates.push({
    locale: "x-default",
    url: siteOrigin + (project ? projectPath("en", project.id) : "/en"),
  })

  const graph = [
    {
      "@type": "Person",
      ...person,
      name: ownerName,
      url: `${siteOrigin}/en`,
      image: `${siteOrigin}/profile-social.jpg`,
      jobTitle: t("hero.role"),
      sameAs: [githubProfile, linkedinProfile],
      knowsAbout: skillCategories.flatMap(({ skills }) => skills),
      ...(project || isRoot ? {} : {
        // OrganizationRole describes the displayed experience, including past roles.
        affiliation: experience.filter(({ id }) => id !== "freelance").map((item) => ({
          "@type": "OrganizationRole",
          roleName: t(item.roleKey),
          description: t(item.periodKey),
          affiliation: { "@type": "Organization", name: t(item.orgKey) },
        })),
      }),
    },
    {
      "@type": "WebSite",
      ...website,
      name: siteName,
      url: `${siteOrigin}/`,
      author: person,
      inLanguage: languages,
    },
  ] as Record<string, unknown>[]

  if (project) {
    const work = { "@id": `${canonical}#project` }
    const breadcrumbs = { "@id": `${canonical}#breadcrumb` }
    graph.push(
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: t(project.titleKey),
        description: t(project.descriptionKey),
        inLanguage: language,
        isPartOf: website,
        mainEntity: work,
        breadcrumb: breadcrumbs,
      },
      {
        "@type": "BreadcrumbList",
        ...breadcrumbs,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("projects.title"), item: `${siteOrigin}/${language}#projects` },
          { "@type": "ListItem", position: 2, name: t(project.titleKey), item: canonical },
        ],
      },
      {
        "@type": project.codeUrl ? "SoftwareSourceCode" : "CreativeWork",
        ...work,
        name: t(project.titleKey),
        description: t(project.descriptionKey),
        url: canonical,
        image,
        inLanguage: language,
        contributor: person,
        keywords: project.technologies,
        ...(project.codeUrl ? { codeRepository: project.codeUrl } : {}),
      },
    )
  } else if (!isRoot) {
    const projectList = { "@id": `${canonical}#projects` }
    graph.push(
      {
        "@type": "ProfilePage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: language,
        isPartOf: website,
        mainEntity: person,
        mentions: projectList,
      },
      {
        "@type": "ItemList",
        ...projectList,
        name: t("projects.title"),
        itemListElement: projects.filter(({ id }) => getProjectRoute(id)).map(({ id, titleKey }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: t(titleKey),
          item: { "@id": `${siteOrigin}${projectPath(language, id)}#project`, url: siteOrigin + projectPath(language, id) },
        })),
      },
    )
  }

  const tag = (attribute: string, key: string, value: string) =>
    `<meta data-page-head ${attribute}="${key}" content="${escapeHtml(value)}">`
  const head = [
    `<title data-page-head="${escapeHtml(pathname)}">${escapeHtml(title)}</title>`,
    tag("name", "description", description),
    `<link data-page-head rel="canonical" href="${canonical}">`,
    ...alternates.map(({ locale, url }) =>
      `<link data-page-head rel="alternate" hreflang="${locale}" href="${url}">`),
    tag("property", "og:type", project || isRoot ? "website" : "profile"),
    tag("property", "og:site_name", siteName),
    tag("property", "og:title", title),
    tag("property", "og:description", description),
    tag("property", "og:url", canonical),
    tag("property", "og:image", image),
    tag("property", "og:image:width", String(imageWidth)),
    tag("property", "og:image:height", String(imageHeight)),
    tag("property", "og:image:alt", project ? t(project.titleKey) : ownerName),
    tag("property", "og:locale", socialLocales[language]),
    ...languages.filter((locale) => locale !== language)
      .map((locale) => tag("property", "og:locale:alternate", socialLocales[locale])),
    tag("name", "twitter:card", project ? "summary_large_image" : "summary"),
    tag("name", "twitter:title", title),
    tag("name", "twitter:description", description),
    tag("name", "twitter:image", image),
    tag("name", "twitter:image:alt", project ? t(project.titleKey) : ownerName),
    `<script data-page-head type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    }).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ")

  return { canonical, head, language, alternates }
}
