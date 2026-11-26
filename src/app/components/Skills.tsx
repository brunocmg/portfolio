import { useLanguage } from "../i18n/LanguageProvider";
import { SectionHead } from "./SectionHead";

// Tecnologias usadas nos projetos + bases do dia a dia.
// Os nomes das categorias ficam em i18n/translations.ts, na mesma ordem.
const skillGroups = [
  ["TypeScript", "Node.js", "Python", "NestJS", "Fastify", "Express", "REST APIs", "JWT", "RabbitMQ"],
  ["PostgreSQL", "Prisma", "DynamoDB", "Neon", "Supabase"],
  ["AWS CDK", "Cognito", "API Gateway", "DynamoDB", "S3 + CloudFront", "SQS + SNS", "CloudWatch"],
  ["Docker", "GitHub Actions", "Linux", "Nginx", "VirtualBox", "Render", "Vercel"],
  ["Jest", "Vitest", "Testcontainers", "Postman", "Locust", "Prometheus", "Grafana"],
  ["Vercel AI SDK", "LLMs (Gemini, Groq, Ollama)", "RAG (pgvector)"],
];

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="px-6 py-20 md:py-24">
      <div className="max-w-[1120px] mx-auto">
        <SectionHead path={t.skills.path} title={t.skills.title} subtitle={t.skills.subtitle} />
        <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((skills, i) => (
            <div key={t.skills.categories[i]} className="bg-card border border-line rounded-lg p-4">
              <h3 className="font-mono text-[13px] text-accent mb-3">{t.skills.categories[i]}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <li key={skill} className="text-xs px-2 py-0.5 rounded-md bg-chip text-muted">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
