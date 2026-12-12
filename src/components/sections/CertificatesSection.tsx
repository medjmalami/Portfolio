import { ExternalLink } from "lucide-react"
import { certificates } from "../../data/certificates"
import { useTranslations } from "../../hooks/use-translations"
import { SectionTransition } from "../section-transition"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"

export function CertificatesSection() {
  const { t } = useTranslations()

  return (
    <section id="certificates" tabIndex={-1} className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <SectionTransition>
          <h2 className="text-3xl font-bold mb-12 text-center">
            {t("certificates.title")}
          </h2>
        </SectionTransition>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {certificates.map((certificate, index) => (
            <SectionTransition key={certificate.id} delay={0.1 * (index + 1)}>
              <Card className="overflow-hidden h-full flex flex-col">
                <div className="relative aspect-video w-full flex items-center justify-center bg-muted">
                  <picture className="block w-full h-full">
                    <source srcSet={certificate.webp} type="image/webp" />
                    <img
                      src={certificate.image}
                      alt={certificate.alt}
                      loading="lazy"
                      decoding="async"
                      className="object-cover w-full h-full"
                      style={{
                        objectPosition: certificate.objectPosition || "center",
                      }}
                    />
                  </picture>
                </div>

                <CardContent className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                    {t(certificate.nameKey)}
                  </h3>

                  <p className="text-muted-foreground mb-4">
                    {certificate.provider}
                  </p>

                  <Button asChild size="sm" variant="outline" className="flex items-center gap-1 mt-auto">
                    <a href={certificate.url} aria-label={`${t("certificates.view")}: ${t(certificate.nameKey)}`}>
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                      {t("certificates.view")}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </SectionTransition>
          ))}
        </div>
      </div>
    </section>
  )
}
