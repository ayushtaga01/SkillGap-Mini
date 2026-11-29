# SkillGap Mini – Career Skill Analyzer

SkillGap Mini is a beginner-friendly career development tool. It helps users compare the skills they already have with skills commonly associated with a career role, then gives them a simple learning roadmap to work through.

This project is currently a **frontend MVP** built for learning and demonstration. Its role and learning data are predefined in the frontend.

## Features

1. **Dashboard** – Introduces the tool and starts the analysis flow.
2. **Career Role Selection** – Choose a predefined career direction.
3. **Skills Checklist** – Mark the skills you already have.
4. **Skill Gap Analysis** – See your skill coverage percentage and which skills you know or can improve.
5. **Learning Roadmap** – Review beginner-friendly learning suggestions and track completed roadmap skills.

### Supported roles

- Frontend Developer
- Python Developer

## Technologies

- React
- Vite
- JavaScript
- CSS

## Run on Windows

You need Node.js and npm installed. Open PowerShell and run:

```powershell
cd C:\Users\AYUSH\Desktop\SkillGap-Mini\frontend
npm.cmd install
npm.cmd run dev
```

Open the local address printed by Vite in your browser. Keep the terminal open while using the app.

To check the project or create a production build, run these from the same `frontend` folder:

```powershell
npm.cmd run lint
npm.cmd run build
```

## Project structure

```text
SkillGap-Mini/
├── README.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── eslint.config.js
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    └── src/
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── main.jsx
        ├── assets/
        │   ├── hero.png
        │   ├── react.svg
        │   └── vite.svg
        ├── components/
        │   ├── RoleSelection.jsx
        │   ├── SkillsChecklist.jsx
        │   ├── SkillGapAnalysis.jsx
        │   └── LearningRoadmap.jsx
        └── data/
            └── careerData.js
```

## Current data and limitations

- Career roles and their required skills are predefined in `frontend/src/data/careerData.js`.
- Learning recommendations and priorities are predefined in the frontend roadmap component.
- The app does **not** currently have a backend, database, or external AI API.
- Role selections, checked skills, and roadmap completion are held in React state. **Progress resets after the page is refreshed.**

## Demo flow

Choose **Get Started**, select a role, mark the skills you already know, review your skill gap, and use the roadmap checkboxes to track learning progress. The flow is designed to be easy to explain and demonstrate as a college placement project MVP.
