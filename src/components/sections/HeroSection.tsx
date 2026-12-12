import { Github, Linkedin, Mail, MapPin } from "lucide-react"
import { useTranslations } from "../../hooks/use-translations"
import { Button } from "../ui/button"
import { followSectionLink } from "../../hooks/use-scroll"
import { githubProfile, linkedinProfile, ownerName } from "../../lib/identity"

interface HeroSectionProps {
  scrollToSection: (section: string) => void
}

export function HeroSection({ scrollToSection }: HeroSectionProps) {
  const { t } = useTranslations()

  return (
    <section className="hero-enter py-20 md:py-32 container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {t("hero.intro")} <span className="text-primary">{ownerName}</span>
            </h1>
            <p className="text-lg font-medium text-foreground/90 mt-2">
              {t("hero.role")}
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-2">
              <MapPin aria-hidden="true" className="h-4 w-4" />
              {t("hero.location")}
            </p>
          </div>
          <p className="text-xl text-muted-foreground">{t("hero.description")}</p>
          <div className="flex gap-4">
            <Button asChild>
              <a href="#projects" onClick={(event) => followSectionLink(event, "projects", scrollToSection)}>{t("hero.viewWork")}</a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact" onClick={(event) => followSectionLink(event, "contact", scrollToSection)}>{t("hero.contactMe")}</a>
            </Button>
          </div>
          <div className="flex gap-4 pt-4">
            <a
              href={githubProfile}
              className="text-muted-foreground hover:text-foreground"
              aria-label="GitHub Profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github aria-hidden="true" className="h-5 w-5" />
            </a>
            <a
              href={linkedinProfile}
              className="text-muted-foreground hover:text-foreground"
              aria-label="LinkedIn Profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin aria-hidden="true" className="h-5 w-5" />
            </a>
            <a
              href="mailto:jmalmohamedamine1@gmail.com"
              className="text-muted-foreground hover:text-foreground"
              aria-label="Send Email"
            >
              <Mail aria-hidden="true" className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="hero-portrait-enter relative aspect-square max-w-md mx-auto">
          <img
            src="/profile.webp"
            srcSet="/profile-448.webp 448w, /profile-896.webp 896w, /profile.webp 1254w"
            sizes="(min-width: 1024px) 448px, (min-width: 768px) 344px, (min-width: 480px) 448px, calc(100vw - 32px)"
            width={1254}
            height={1254}
            fetchPriority="high"
            alt={ownerName}
            className="rounded-full object-cover w-full h-full"
          />
        </div>
      </div>
    </section>
  )
}
