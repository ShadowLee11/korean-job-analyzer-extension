# 🇰🇷 Korean Job Analyzer Extension & Tool

Local-first browser extension and Next.js web tool for analyzing Korean job postings (Saramin, Wanted, JobKorea), extracting tech stacks, experience levels, requirements, and salary comparisons using local heuristic rules.

## ✨ Features

- **Local-First & Privacy-Focused**: All analysis happens entirely locally in your browser or Next.js app without sending private data to external AI APIs.
- **Multi-Platform Support**: Detects and parses postings from **Saramin (사람인)**, **Wanted (원티드)**, and **JobKorea (잡코리아)**.
- **Tech Stack Extraction**: Automatically detects modern web frameworks, languages, databases, and DevOps tools (React, Next.js, TypeScript, Spring Boot, Docker, etc.).
- **Salary & Requirement Parsing**: Extracts experience requirements and salary estimates.
- **Browser Extension & Next.js UI**: Use as a Chrome/Edge extension popup or via the Next.js web dashboard.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm test

# Build extension scripts
npm run extension:build
```

---

## 📂 Project Structure

- `src/lib/parser.ts`: Core heuristic analysis engine.
- `src/extension/`: Chrome extension background and content scripts.
- `src/pages/`: Next.js web dashboard.
- `public/`: Manifest.json and extension popup UI.
- `.github/workflows/ci.yml`: Automated CI test workflow.

---

## 📄 License

MIT
