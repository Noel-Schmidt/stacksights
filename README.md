# Stacksights

Stacksights is a developer-focused tool for detecting and analyzing the technology stack of any website.

It scans a given URL and identifies frameworks, libraries, analytics tools, and infrastructure using fast, signal-based detection.

---

## Features

* Detect frontend frameworks (React, Vue, Next.js, etc.)
* Identify analytics tools (Google Analytics, GTM, etc.)
* Recognize CMS and platforms (WordPress, Shopify, etc.)
* Inspect hosting and infrastructure signals
* Fast scanning without heavy overhead
* Designed for extensibility and accuracy

---

## Project Structure

This project uses a monorepo setup with pnpm and Turborepo:

```
apps/
  api/        # Fastify API

packages/
  scanner/    # Core detection engine
  db/         # Database layer
```

---

## Getting Started

### Install dependencies

```
pnpm install
```

### Run development server

```
pnpm dev
```

---

## How It Works

Stacksights uses a signal-based detection approach:

* HTML parsing (meta tags, script sources)
* Pattern matching
* Heuristic scoring
* Optional headless browser analysis

The core logic lives in the `scanner` package and is fully decoupled from the API.

---

## Contributing

Contributions are welcome. Feel free to open issues or submit pull requests.

---

## License

MIT