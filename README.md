# Uday Vijay Diware — Personal Portfolio

Personal portfolio website for **Uday Vijay Diware**, ML & AI Engineer and Computer Science graduate (2025) based in Akola, Maharashtra, India.

The site presents my background, education, skills, downloadable resume, and featured ML/AI projects — with an emphasis on evaluated systems: measured retrieval quality, benchmarked recommenders, and quantitative decision tools where every number can be traced to its source.

- **LinkedIn:** [linkedin.com/in/uday-diware](https://www.linkedin.com/in/uday-diware)
- **GitHub:** [github.com/DataScienceEnthusiastic](https://github.com/DataScienceEnthusiastic)
- **Email:** [udaydiware@gmail.com](mailto:udaydiware@gmail.com)

## Featured projects

| Project | What it is | Evidence |
| :--- | :--- | :--- |
| [Knowledge Radar](https://github.com/DataScienceEnthusiastic/Knowledge_radar) | Multi-modal RAG over PDFs, images (OCR), YouTube transcripts & web pages, with hybrid BM25 + dense retrieval, dual-context auditing, live web verification, and cloud→local (Ollama) LLM fallback | Recall@5 0.9786 · MRR 0.8905 · NDCG@5 0.9096 (held-out N=70, 95% bootstrap CIs) · 41 tests |
| [Real-Estate-Analyzer](https://github.com/DataScienceEnthusiastic/Real-Estate-Analyzer) | Pune residential underwriting engine — Maharashtra stamp duty & Ready Reckoner floors, GST/TDS, Section 24/71B tax treatment, post-2024 LTCG rules, and a 4-gate decision engine | Ranks all 43 Pune micro-markets (Top 3 + rationale) · downside tested at +200 bps · PDF/CSV audit exports |
| [Vireo Support](https://github.com/DataScienceEnthusiastic/vireo_support_public) | AI-assisted support-ticket classification & routing across 11 categories, with deterministic team routing, confidence guardrails, and audit logging | 81.42% CV accuracy (macro F1 82.09%) · deliberately assist-only / human-in-the-loop · ₹0 per-ticket inference |
| [Financial Due Diligence Engine](https://github.com/DataScienceEnthusiastic/financial-due-diligence-engine) | Provenance-preserving document extraction for PDF, TXT, CSV, and XLSX/XLS — every block, table, and cell traceable to its source | Typed schema (`schema_version 1.0`) · unit + integration tests · no API keys required |
| [Research Paper Recommendation](https://github.com/DataScienceEnthusiastic/Research_paper_recommendation) | Dual-representation NLP recommender over arXiv metadata — TF-IDF lexical matching + 384-d Sentence-BERT semantic embeddings, with K-Means/PCA/t-SNE research-landscape maps | Precision@K / MRR / diversity / coverage benchmarking · Flask + Plotly |
| [SquadronTrip](https://github.com/DataScienceEnthusiastic/SquadronTrip---A-Multi-Agent-Travel-Planner-with-LangGraph) | Multi-agent travel planner — LangGraph workflow coordinating flight, hotel, itinerary, and response agents | FastAPI backend · PostgreSQL state persistence |

## About this site

A fully responsive, dependency-light static site:

- **About** — profile summary and focus areas (multi-modal RAG & LLMs, NLP & recommendation engines, ML analytics, FastAPI pipelines)
- **Resume** — education, awards, skills, and a downloadable resume/CV
- **Portfolio** — featured projects with category filters, each linking to its GitHub repository
- **Contact** — contact details and a working contact form

## Tech stack

- HTML5
- CSS3 (custom properties, responsive layout)
- Vanilla JavaScript (page navigation, portfolio filtering, sidebar, form validation)
- Ionicons (via CDN) and Google Fonts (Poppins)

No build step and no package manager required.

## Run locally

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/DataScienceEnthusiastic/portfolio-.git
cd portfolio-
```

Or serve it with any static file server, for example:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Project structure

```text
portfolio-/
├── index.html              # Single-page site (About / Resume / Portfolio / Contact)
├── assets/
│   ├── css/
│   │   └── style.css       # All site styles
│   ├── js/
│   │   └── script.js       # Navigation, filtering, sidebar, form handling
│   ├── images/             # Avatar, project images, icons
│   └── resume.html         # Downloadable resume / CV page
├── LICENSE
└── README.md
```

## Background

- **B.E. Computer Science & Engineering**, College of Engineering and Technology Akola (2021–2025) — CGPA 8.45
- **Academic Excellence Award** (₹11,000) for outstanding academic performance

## Contact

Open to ML / AI Engineer and Data Scientist roles.

- Email: [udaydiware@gmail.com](mailto:udaydiware@gmail.com)
- LinkedIn: [linkedin.com/in/uday-diware](https://www.linkedin.com/in/uday-diware)
- GitHub: [github.com/DataScienceEnthusiastic](https://github.com/DataScienceEnthusiastic)

## License & credits

This site is built on the open-source **vCard personal portfolio template by [codewithsadee](https://github.com/codewithsadee)**, substantially customized with my own content, projects, and resume. The template is distributed under the MIT License — see [LICENSE](LICENSE) for the full text and original copyright notice.
