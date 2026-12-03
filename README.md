# AlessandroIannielloPortfolio

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

The four pages (Home, Profile, Projects and Contact) are prerendered to static HTML (`outputMode: "static"`), so each page ships its own title, description, canonical URL and `<h1>`. Profile combines the background, experience, skills and education sections. The former `/about`, `/experience`, `/skills` and `/education` routes redirect to `/profile`. Cloudflare Pages serves each route as a folder (`/profile` redirects to `/profile/`), which is why canonical URLs and `public/sitemap.xml` end with a slash.

## Deploying to Cloudflare Pages

```bash
ng build
wrangler pages deploy dist/alessandro-ianniello-portfolio/browser --project-name=alessandro-portfolio --branch=main
```

`public/_headers` sets caching policies for hashed JS/CSS and static assets. This repository does not include a Cloudflare Pages Function or contact API; the contact form is currently marked as work in progress, with direct contact links available.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
