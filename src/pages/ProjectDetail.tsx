import { ArrowLeft, ChevronLeft, ChevronRight, Github, Lock } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link, Navigate, useLocation, useNavigationType, useParams } from "react-router-dom"
import { LanguageSwitcher } from "../components/language-switcher"
import { ThemeSwitcher } from "../components/theme-switcher"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { getCaseStudyNarrative, getProjectCaseStudy } from "../data/project-case-studies"
import { type ProjectMedia } from "../data/projects"
import { getProjectRoute } from "../lib/routes"
import { useTranslations } from "../hooks/use-translations"

export default function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>()
  const location = useLocation()
  const navigationType = useNavigationType()
  const { language, t } = useTranslations()
  const project = getProjectRoute(projectId)
  const study = projectId ? getProjectCaseStudy(projectId) : undefined

  const [mediaIndex, setMediaIndex] = useState(0)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const scrollTimer = useRef<number>()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
    if (navigationType === "PUSH") headingRef.current?.focus({ preventScroll: true })
  }, [location.pathname, navigationType])

  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 })
    setMediaIndex(0)
    return () => {
      window.clearTimeout(scrollTimer.current)
      scrollTimer.current = undefined
    }
  }, [projectId, language])

  const mediaItems: ProjectMedia[] = project?.media.length
    ? project.media
    : project ? [{
      type: "screenshot",
      src: project.image,
      alt: project.alt,
      width: project.imageWidth,
      height: project.imageHeight,
    }] : []
  const hasMultiple = mediaItems.length > 1

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current
    if (!el) return
    const direction = language === "ar" ? -1 : 1
    el.scrollTo({ left: direction * index * el.clientWidth, behavior: "smooth" })
    setMediaIndex(index)
    window.clearTimeout(scrollTimer.current)
    scrollTimer.current = window.setTimeout(() => {
      scrollTimer.current = undefined
    }, 400)
  }

  const goPrev = () => scrollToIndex((mediaIndex - 1 + mediaItems.length) % mediaItems.length)
  const goNext = () => scrollToIndex((mediaIndex + 1) % mediaItems.length)

  // Keep the dots (and desktop arrow state) in sync when the user swipes on mobile
  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      if (scrollTimer.current !== undefined) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const width = el.clientWidth || 1
        const index = Math.max(0, Math.min(mediaItems.length - 1, Math.round(Math.abs(el.scrollLeft) / width)))
        setMediaIndex((prev) => (prev !== index ? index : prev))
      })
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener("scroll", onScroll)
    }
  }, [mediaItems.length])

  if (!project || !study) return <Navigate to={`/${language}`} replace />

  return (
    <main className="case-study-page min-h-screen bg-background text-foreground">
      <header className="case-study-nav">
        <div className="container mx-auto flex items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Button asChild variant="ghost" size="sm">
            <Link
              to={`/${language}#projects`}
              className="inline-flex items-center gap-2"
            >
              <ArrowLeft aria-hidden="true" data-icon="inline-start" className="h-4 w-4 shrink-0" />
              {t("projects.back")}
            </Link>
          </Button>
          <div className="flex items-center gap-2"><ThemeSwitcher /><LanguageSwitcher /></div>
        </div>
      </header>

      <div className="container mx-auto max-w-7xl px-5 pb-24 pt-10 lg:px-8 lg:pt-16">
        <article>
          <header className="case-study-hero">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="case-study-kicker">{t("projects.caseStudy")}</span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              <span>{project.technologies.slice(0, 2).join(" · ")}</span>
            </div>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
              <div>
                <h1 ref={headingRef} tabIndex={-1} className="mt-5 max-w-4xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.055em] md:text-7xl">{t(project.titleKey)}</h1>
                <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground md:text-xl">{t(project.descriptionKey)}</p>
              </div>
              <div className="flex flex-col gap-3 border-l border-border pl-5 text-sm text-muted-foreground lg:mb-2">
                <span className="font-mono text-xs uppercase tracking-[0.16em]">Stack</span>
                <div className="flex flex-wrap gap-2">{project.technologies.map((tech) => <Badge key={tech} variant="secondary" className="font-normal">{tech}</Badge>)}</div>
              </div>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:max-w-md">
              {project.codeUrl ? (
                <Button asChild variant="outline" className="w-full justify-center">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <Github aria-hidden="true" className="h-4 w-4 shrink-0" />
                    {t("projects.code")}
                  </a>
                </Button>
              ) : (
                <div className="flex min-h-10 w-full items-center justify-center rounded-md border border-border px-3 text-sm text-muted-foreground">
                  <Lock aria-hidden="true" className="mr-2 h-4 w-4 shrink-0" />
                  {t("projects.privateRepo")}
                </div>
              )}
            </div>
          </header>

          <section className="mt-12 lg:mt-16" aria-labelledby="project-media-heading">
            <div className="sr-only"><h2 id="project-media-heading">{t("projects.screenshots")}</h2></div>

            <div className="relative mt-6">
              <div
                ref={scrollerRef}
                tabIndex={0}
                role="group"
                aria-labelledby="project-media-heading"
                className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
              >
                {mediaItems.map((media, index) => (
                  <figure key={index} className="case-study-media w-full flex-none snap-center">
                    {media.type === "screenshot" ? (
                      <picture className="block">
                        {media.webp && <source srcSet={media.webp} type="image/webp" />}
                        <img
                          src={media.src}
                          alt={media.alt}
                          width={media.width}
                          height={media.height}
                          decoding={index === 0 ? undefined : "async"}
                          fetchPriority={index === 0 ? "high" : undefined}
                          className={`w-full h-auto ${project.imagePosition ?? ""}`}
                          loading={index === 0 ? "eager" : "lazy"}
                        />
                      </picture>
                    ) : (
                      <video
                        className="aspect-[16/9] w-full bg-muted object-cover"
                        controls
                        poster={media.poster}
                        preload="none"
                        aria-label={media.title}
                      >
                        <source src={media.src} type="video/mp4" />
                      </video>
                    )}
                    <figcaption>
                      {media.type === "screenshot"
                        ? media.label ?? media.alt
                        : `${media.title}${media.description ? ` — ${media.description}` : ""}`}
                    </figcaption>
                  </figure>
                ))}
              </div>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label={t("projects.previousMedia")}
                    className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-border bg-background/80 p-2 shadow-sm backdrop-blur transition hover:bg-background md:flex"
                  >
                    <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={t("projects.nextMedia")}
                    className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-border bg-background/80 p-2 shadow-sm backdrop-blur transition hover:bg-background md:flex"
                  >
                    <ChevronRight aria-hidden="true" className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {hasMultiple && (
              <div className="mt-4 flex items-center justify-center gap-2">
                {mediaItems.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollToIndex(index)}
                    aria-label={`${t("projects.goToMedia")} ${index + 1}`}
                    aria-current={index === mediaIndex ? "true" : undefined}
                    className={`h-2 rounded-full transition-all ${index === mediaIndex ? "w-6 bg-foreground" : "w-2 bg-border"
                      }`}
                  />
                ))}
              </div>
            )}
          </section>

          <section className="case-study-body mt-16 border-t border-border pt-10 lg:mt-24 lg:pt-14">
            <h2 className="max-w-3xl text-balance text-3xl font-medium tracking-[-0.04em] md:text-5xl">{t("projects.caseStudy")}</h2>
            <p className="mt-8 max-w-4xl text-pretty text-lg leading-9 text-muted-foreground md:text-xl md:leading-10">
              {getCaseStudyNarrative(study, language)}
            </p>
          </section>

        </article>
      </div>
    </main >
  )
}
