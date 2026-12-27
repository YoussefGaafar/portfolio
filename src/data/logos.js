// Logos come from Simple Icons at build time, so only the shapes that are used reach the page.
import * as si from 'simple-icons';

const brand = (icon) => ({ d: icon.path });
const line = (d) => ({ d, line: true }); // neutral drawings for skills without a free logo
export const logos = {
  'Next.js': brand(si.siNextdotjs), React: brand(si.siReact), Angular: brand(si.siAngular), Express: brand(si.siExpress), Medusa: brand(si.siMedusa), 'NgRx Signals': brand(si.siNgrx), RxJS: brand(si.siReactivex), 'Tailwind CSS': brand(si.siTailwindcss), Bootstrap: brand(si.siBootstrap), OpenTelemetry: brand(si.siOpentelemetry),
  TypeScript: brand(si.siTypescript), JavaScript: brand(si.siJavascript), Python: brand(si.siPython), HTML: brand(si.siHtml5), CSS: brand(si.siCss), 'C++': brand(si.siCplusplus), C: brand(si.siC),
  'Node.js': brand(si.siNodedotjs), OpenAPI: brand(si.siOpenapiinitiative), PostgreSQL: brand(si.siPostgresql), Prisma: brand(si.siPrisma), Redis: brand(si.siRedis), Meilisearch: brand(si.siMeilisearch),
  Docker: brand(si.siDocker), 'GitHub Actions': brand(si.siGithubactions), Jest: brand(si.siJest), Nx: brand(si.siNx), Git: brand(si.siGit),
  'C#': line('M12.2 8.2a5.4 5.4 0 1 0 0 7.6M16 8.4l-1 7.2M19.6 8.4l-1 7.2M14 10.6h7M13.6 13.4h7'),
  SQL: line('M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3zM4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3'),
  Playwright: line('M3 4.5h18v15H3zM3 8.6h18M6 6.6h.01M8.4 6.6h.01M8.4 14l2.4 2.4 4.8-4.8'),
  iyzico: line('M2.5 5.5h19v13h-19zM2.5 9.7h19M6 14.8h4.5'),
  PayFor: line('M3 9.2 12 4l9 5.2H3zM5.5 9.4v8M10 9.4v8M14 9.4v8M18.5 9.4v8M3.4 20h17.2'),
  '3D Secure': line('M12 2.8 20 5.6v6c0 4.8-3.3 8-8 9.8-4.7-1.8-8-5-8-9.8v-6zM9.2 11h5.6v4.4H9.2zM10.2 11V9.7a1.8 1.8 0 0 1 3.6 0V11'),
  Webhooks: line('M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM5.5 14a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM18.5 14a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM10.5 9.6 7 14.4M13.5 9.6l3.5 4.8M8.6 17h6.8'),
};
