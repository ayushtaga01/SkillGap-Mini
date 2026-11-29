# SkillGap Mini

SkillGap Mini is a frontend web application that helps users identify gaps between their current skills and the skills required for a selected career role. It provides a simple, guided workflow for career selection, skill assessment, gap analysis, and learning-roadmap tracking.

The project is built as a learning-focused MVP for students and early-career learners.

## Problem Statement

Students and aspiring developers often find it difficult to determine which skills are required for a target role and which skills they still need to learn. Career guidance is commonly spread across different courses, tutorials, and job descriptions.

## Project Objective

The objective of SkillGap Mini is to provide a clear and structured way to:

- Compare existing skills with role-specific requirements.
- View skill coverage as a percentage.
- Identify skills that need improvement.
- Follow a practical learning roadmap for the selected role.

## Key Features

- **Dashboard:** Introduces the application and starts the career-assessment flow.
- **Career Role Selection:** Allows users to select a predefined career role.
- **Skills Checklist:** Enables users to mark the skills they already possess.
- **Skill Gap Analysis:** Calculates the percentage of role skills already selected and separates known skills from skills to improve.
- **Learning Roadmap:** Provides learning objectives, activities, and practical mini-tasks, with checkboxes for completion tracking.

## Supported Roles

- Frontend Developer
- Python Developer

## Technology Stack

- **Frontend:** React
- **Build Tool:** Vite
- **Programming Language:** JavaScript
- **Styling:** CSS

## Installation and Local Setup

### Prerequisites

- Node.js
- npm

### Steps

1. Open a terminal and navigate to the project folder.
2. Move into the frontend directory:

   ```powershell
   cd frontend
   ```

3. Install the project dependencies:

   ```powershell
   npm install
   ```

4. Start the development server:

   ```powershell
   npm run dev
   ```

5. Open the local URL printed by Vite in a browser.

### Optional Validation Commands

Run these commands from the `frontend` directory. Run `npm run build` before `npm run preview` so that the preview server serves the latest production build:

```powershell
npm run lint
npm run build
npm run preview
```

## Project Folder Structure

```text
SkillGap-Mini/
├── README.md
└── frontend/
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   └── favicon.svg
    └── src/
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── main.jsx
        ├── assets/
        │   └── hero.png
        ├── components/
        │   ├── LearningRoadmap.jsx
        │   ├── RoleSelection.jsx
        │   ├── SkillGapAnalysis.jsx
        │   └── SkillsChecklist.jsx
        └── data/
            └── careerData.js
```

## How the Application Works

1. The dashboard introduces the guided assessment flow.
2. The user selects Frontend Developer or Python Developer.
3. The application displays the role's predefined skills for checklist selection.
4. Selected skills are compared with all skills required by the chosen role.
5. The skill-gap screen displays skill coverage, known skills, and skills to improve.
6. The learning-roadmap screen presents missing skills with a learning objective, recommended activity, and practical mini-task.
7. The user can mark roadmap items as completed and view the current completion percentage.

## Current Limitations

- This is a frontend-only MVP.
- Career roles and learning recommendations are predefined.
- The application has no backend or database.
- It does not use an external AI API.
- Role selection, checklist selections, and roadmap progress are stored only in React state.
- Progress resets after the browser refreshes.

## Planned Future Improvements

The following features are proposed for future development and are not currently implemented:

- Persistent progress using browser storage or a database.
- User accounts and role-based dashboards.
- Additional career roles and customizable skill sets.
- Personalized recommendations based on saved user progress.
- Backend APIs for role, skill, and roadmap management.
- AI-assisted learning recommendations and progress insights.
- Progress history and downloadable skill-gap reports.
