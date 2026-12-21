# Uday Vijay Diware — Portfolio

Personal portfolio website for **Uday Vijay Diware**, ML & AI Engineer and Computer
Science graduate (2025) based in Akola, Maharashtra, India.

**Live site:** https://datascienceenthusiastic.github.io/portfolio-/

The site presents my background, selected projects, skills, education, and contact
details. Project descriptions state only what each project's code currently does.

- **Email:** [udaydiware@gmail.com](mailto:udaydiware@gmail.com)
- **LinkedIn:** [linkedin.com/in/uday-diware](https://www.linkedin.com/in/uday-diware)
- **GitHub:** [github.com/DataScienceEnthusiastic](https://github.com/DataScienceEnthusiastic)

## Selected projects

| Project | What it is |
| :--- | :--- |
| [Knowledge Radar](https://github.com/DataScienceEnthusiastic/Knowledge_radar) | Tenant-isolated document-intelligence and RAG application (in active development): PDF/image/webpage/YouTube-caption ingestion, hybrid FastEmbed + BM25 retrieval with Reciprocal Rank Fusion, SQLite storage, and answers with validated [E#] citations |
| [Real-Estate-Analyzer](https://github.com/DataScienceEnthusiastic/Real-Estate-Analyzer) | Pune residential underwriting engine: four-gate decision engine, explicit Maharashtra/India statutory and tax modelling, 43-locality ranking, formula proofs, PDF/CSV audit exports |
| [Vireo Support](https://github.com/DataScienceEnthusiastic/vireo_support_public) | AI-assisted support-ticket classification and routing across 11 categories, with deterministic routing rules, confidence guardrails, and a human-in-the-loop workflow |
| [Financial Due Diligence Engine](https://github.com/DataScienceEnthusiastic/financial-due-diligence-engine) | Provenance-preserving extraction for PDF, TXT, CSV, XLSX, and XLS documents, with typed schema-versioned JSON output and tests in CI |
| [Research Paper Recommendation](https://github.com/DataScienceEnthusiastic/Research_paper_recommendation) | NLP recommender over arXiv metadata: TF-IDF + 384-dimensional Sentence-BERT representations, K-Means/PCA/t-SNE landscape maps, Flask + Plotly interface |
| [SquadronTrip](https://github.com/DataScienceEnthusiastic/SquadronTrip---A-Multi-Agent-Travel-Planner-with-LangGraph) | Multi-agent travel planner: LangGraph workflow coordinating flight, hotel, itinerary, and response agents behind a FastAPI backend with PostgreSQL state |

## About this site

A dependency-free static site — no build step, no frameworks, no icon or font CDNs:

- **Hero** — role, focus, and direct contact links
- **About** — background and areas of work
- **Projects** — selected work with category filtering, each linking to its repository
- **Skills** — grouped by area
- **Education & awards**
- **Contact** — direct contact options plus a form
- **Resume** — printable resume page at `assets/resume.html`

Accessibility: semantic landmarks, skip link, visible focus states, labelled form
fields, and `prefers-reduced-motion` support. Layout is responsive and mobile-first.

## Tech stack

- HTML5 (semantic markup, Open Graph/Twitter meta, JSON-LD Person schema)
- CSS3 (custom properties, grid/flexbox, system font stack)
- Vanilla JavaScript (project filtering, footer year)

## Run locally

```bash
git clone https://github.com/DataScienceEnthusiastic/portfolio-.git
cd portfolio-
python -m http.server 8000
# then open http://localhost:8000
```

## Project structure

```text
portfolio-/
├── index.html              # Single-page site
├── assets/
│   ├── css/
│   │   └── style.css       # All site styles
│   ├── js/
│   │   └── script.js       # Project filtering, footer year
│   └── resume.html         # Printable resume page
├── LICENSE
└── README.md
```

## Background

- **B.E. Computer Science & Engineering**, College of Engineering and Technology
  Akola (2021–2025) — CGPA 8.45
- **Academic Excellence Award** (₹11,000) for outstanding academic performance

## Contact

Open to ML / AI Engineer and Data Scientist roles.

- Email: [udaydiware@gmail.com](mailto:udaydiware@gmail.com)
- LinkedIn: [linkedin.com/in/uday-diware](https://www.linkedin.com/in/uday-diware)
- GitHub: [github.com/DataScienceEnthusiastic](https://github.com/DataScienceEnthusiastic)
