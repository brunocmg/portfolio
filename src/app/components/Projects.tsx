import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { Method, SectionHead } from "./SectionHead";

type Project = {
  slug: string;
  technologies: string[];
  github: string;
  demo?: string;
  // Prints da tela em public/projects/. Com mais de um, o card mostra abas para alternar.
  images?: { label: string; src: string }[];
  status: "done" | "wip";
};

// Títulos e descrições ficam em i18n/translations.ts, na mesma ordem
const projects: Project[] = [
  {
    slug: "movie-catalog-api",
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
    github: "https://github.com/brunocmg/movie-catalog-api",
    demo: "https://movie-catalog-eosin-gamma.vercel.app/",
    images: [
      { label: "app", src: "/projects/movie-catalog-api.png" },
      { label: "swagger", src: "/projects/movie-api-swagger.png" },
    ],
    status: "done",
  },
  {
    slug: "marketplace-aws",
    technologies: ["TypeScript", "AWS CDK", "Cognito", "DynamoDB", "SQS + SNS"],
    github: "https://github.com/brunocmg/marketplace-aws",
    status: "wip",
  },
  {
    slug: "gigdesk",
    technologies: ["Next.js", "Vercel AI SDK", "PostgreSQL + pgvector", "Prisma", "Better Auth"],
    github: "https://github.com/brunocmg/gigdesk",
    status: "wip",
  },
  {
    slug: "virtualized-web-cluster",
    technologies: ["VirtualBox", "Nginx", "Locust", "Prometheus", "Grafana"],
    github: "https://github.com/brunocmg/virtualized-web-cluster",
    images: [{ label: "grafana", src: "/projects/virtualized-web-cluster-grafana.png" }],
    status: "done",
  },
  {
    slug: "subscription-control",
    technologies: ["Fastify", "PostgreSQL", "Prisma", "RabbitMQ", "Vitest"],
    github: "https://github.com/brunocmg/subscription-control",
    status: "wip",
  },
];

// 3 cards em cima e 2 embaixo, todos com a mesma largura.
// Desktop: grid de 6 colunas, cada card ocupa 2; os dois de baixo começam na
// coluna 2 para ficarem centralizados. Tablet: 2 colunas, o último centralizado.
const gridSpan = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2 lg:col-start-2",
  "md:col-span-2 md:w-[calc(50%-9px)] md:justify-self-center lg:col-span-2 lg:w-auto lg:justify-self-stretch",
];

// Imagem em 16:9, proporção de um print de tela (ex.: 1920x1080)
function ProjectImage({ images, alt, empty }: { images?: Project["images"]; alt: string; empty: string }) {
  const [active, setActive] = useState(0);

  if (!images?.length) {
    return (
      <div className="aspect-video grid place-items-center bg-chip border-b border-line font-mono text-xs text-muted">
        <span>
          <span className="text-wip">404</span> · {empty}
        </span>
      </div>
    );
  }

  const current = images[active];
  return (
    <div className="aspect-video relative bg-chip border-b border-line">
      <img
        src={current.src}
        alt={`${alt}: ${current.label}`}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      {images.length > 1 && (
        <div className="absolute bottom-2 right-2 flex rounded-md overflow-hidden border border-line bg-card/90 backdrop-blur font-mono text-[11px]">
          {images.map((image, i) => (
            <button
              key={image.label}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`px-2 py-1 transition-colors ${i === active ? "bg-accent text-on-accent" : "text-muted hover:text-fg"}`}
            >
              {image.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="px-6 py-20 md:py-24">
      <div className="max-w-[1120px] mx-auto">
        <SectionHead path={t.projects.path} title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => {
            const text = t.projects.items[index];
            return (
              <article
                key={project.slug}
                className={`${gridSpan[index]} flex flex-col bg-card border border-line rounded-lg overflow-hidden hover:border-accent transition-colors`}
              >
                <div className="px-3.5 py-2.5 bg-chip border-b border-line font-mono text-[12.5px] text-muted truncate">
                  <Method />
                  {t.projects.itemPath}
                  {project.slug}
                </div>

                <ProjectImage images={project.images} alt={text.title} empty={t.projects.noImage} />

                <div className="p-4 flex flex-col gap-2.5 flex-1">
                  <h3 className="text-[17px] font-semibold">{text.title}</h3>
                  <p className="text-sm text-muted">{text.description}</p>

                  <table className="w-full text-[12.5px] mt-1">
                    <tbody>
                      <tr className="border-t border-line">
                        <td className="font-mono text-muted w-[60px] py-1.5 align-top">status</td>
                        <td className={`py-1.5 ${project.status === "done" ? "text-get" : "text-wip"}`}>
                          {t.projects.status[project.status]}
                        </td>
                      </tr>
                      <tr className="border-t border-line">
                        <td className="font-mono text-muted py-1.5 align-top">stack</td>
                        <td className="py-1.5">{project.technologies.join(", ")}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="mt-auto pt-1 flex gap-4 text-[13.5px] font-medium">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      {t.projects.viewCode}
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                        {t.projects.viewDemo}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://github.com/brunocmg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-line text-[15px] font-medium hover:border-accent transition-colors"
          >
            {t.projects.moreOnGithub}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
