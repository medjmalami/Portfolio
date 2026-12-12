import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import { projectPath } from "../../lib/routes";
import { useTranslations } from "../../hooks/use-translations";
import { SectionTransition } from "../section-transition";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";

export function ProjectsSection() {
  const { t, language } = useTranslations();

  const isClientProject = (project: (typeof projects)[0]) =>
    !project.liveUrl && !project.codeUrl;

  return (
    <section id="projects" tabIndex={-1} className="py-20">
      <div className="container mx-auto px-4">
        <SectionTransition>
          <h2 className="text-3xl font-bold mb-12 text-center">
            {t("projects.title")}
          </h2>
        </SectionTransition>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <SectionTransition key={project.id} delay={0.1 * (index + 1)}>
              <Card className="overflow-hidden h-full flex flex-col">
                <div className="relative aspect-video w-full flex items-center justify-center bg-muted">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    className={` w-full h-full ${project.imagePosition ?? ""}`}
                  />
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">
                      {t(project.titleKey)}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {t(project.descriptionKey)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="sm">
                      <Link
                        to={projectPath(language, project.id)}
                        aria-label={`${t("projects.viewDetails")}: ${t(project.titleKey)}`}
                        className="inline-flex items-center gap-2"
                      >
                        {t("projects.viewDetails")}
                        <ArrowRight aria-hidden="true" data-icon="inline-end" className="h-4 w-4" />
                      </Link>
                    </Button>
                    {isClientProject(project) ? (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1 py-1.5 px-3"
                      >
                        <Lock aria-hidden="true" className="h-3 w-3" />
                        {t("projects.clientProject")}
                      </Badge>
                    ) : (
                      <>
                        {project.liveUrl && (
                          <Button asChild size="sm" variant="outline" className="flex items-center gap-1">
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink aria-hidden="true" className="h-4 w-4" />
                              {t("projects.liveDemo")}
                            </a>
                          </Button>
                        )}
                        {project.codeUrl && (
                          <Button asChild size="sm" variant="outline" className="flex items-center gap-1">
                            <a
                              href={project.codeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${t("projects.code")}: ${t(project.titleKey)}`}
                            >
                              <Github aria-hidden="true" className="h-4 w-4" />
                              {t("projects.code")}
                            </a>
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </SectionTransition>
          ))}
        </div>
      </div>
    </section>
  );
}
