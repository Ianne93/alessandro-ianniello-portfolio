# Il sito

Portfolio bilingue (italiano/inglese) di Alessandro Ianniello, sviluppatore full stack .NET e Angular. Presenta il profilo professionale, le competenze, la formazione e una selezione di progetti.

## Cosa offre

- **Home:** presentazione e download del CV.
- **Profilo:** esperienza, competenze e formazione in un'unica pagina.
- **Progetti:** filtri per categoria e dettagli dei progetti.
- **Contatti:** email, telefono e profili social. Il modulo è attualmente indicato come *Work in progress* e non è collegato a un'API.
- Tema chiaro/scuro e selettore lingua.

## Tecnologia e pubblicazione

Realizzato con Angular 22, TypeScript e Tailwind CSS 4. Le route sono configurate per il prerendering statico. `npm run build` genera i file pubblicabili in `dist/alessandro-ianniello-portfolio/browser`.

Il repository documenta una pubblicazione manuale su Cloudflare Pages tramite Wrangler:

```bash
wrangler pages deploy dist/alessandro-ianniello-portfolio/browser --project-name=alessandro-portfolio --branch=main
```

Non sono presenti una pipeline CI/CD o funzioni Cloudflare nel repository.
