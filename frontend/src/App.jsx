import { useState } from 'react'
import RoleSelection from './components/RoleSelection.jsx'
import SkillsChecklist from './components/SkillsChecklist.jsx'
import SkillGapAnalysis from './components/SkillGapAnalysis.jsx'
import LearningRoadmap from './components/LearningRoadmap.jsx'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard')
  const [selectedRole, setSelectedRole] = useState(null)
  const [selectedSkillIds, setSelectedSkillIds] = useState([])
  const [completedRoadmapSkillIds, setCompletedRoadmapSkillIds] = useState([])

  function handleSelectRole(role) {
    if (selectedRole?.id !== role.id) {
      setSelectedSkillIds([])
    }

    setSelectedRole(role)
  }

  function handleToggleSkill(skillId) {
    setSelectedSkillIds((currentSkillIds) =>
      currentSkillIds.includes(skillId)
        ? currentSkillIds.filter((id) => id !== skillId)
        : [...currentSkillIds, skillId],
    )
  }

  function handleToggleCompletedSkill(skillId) {
    setCompletedRoadmapSkillIds((currentSkillIds) =>
      currentSkillIds.includes(skillId)
        ? currentSkillIds.filter((id) => id !== skillId)
        : [...currentSkillIds, skillId],
    )
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <a className="brand" href="/" aria-label="SkillGap Mini home">
          <span className="brand-mark" aria-hidden="true">
            SG
          </span>
          <span>SkillGap Mini</span>
        </a>
        <span className="header-note">Career development workspace</span>
      </header>

      {currentScreen === 'dashboard' && (
        <>
          <section className="dashboard-hero" aria-labelledby="dashboard-title">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="status-dot" aria-hidden="true"></span>
                YOUR CAREER, YOUR NEXT STEP
              </span>
              <h1 id="dashboard-title">SkillGap Mini</h1>
              <p className="hero-subtitle">
                Discover your skill gaps. Build your career roadmap.
              </p>
              <p className="hero-description">
                Get a clearer picture of the skills you have and the ones that
                can help you move toward your career goals.
              </p>
              <button
                className="button button-primary"
                type="button"
                onClick={() => setCurrentScreen('roleSelection')}
              >
                Get Started
                <span aria-hidden="true">-&gt;</span>
              </button>
            </div>

            <aside className="journey-card" aria-label="How it works">
              <div className="journey-card-heading">
                <div>
                  <span className="eyebrow">YOUR PATH FORWARD</span>
                  <h2>A little progress goes a long way</h2>
                </div>
                <span className="journey-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 17.5 9 12l3.5 3.5L20 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M15.5 7H20v4.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <ol className="journey-steps">
                <li className="journey-step">
                  <span className="step-number">01</span>
                  <span>
                    <strong>Choose a career role</strong>
                    <small>Pick a direction to explore</small>
                  </span>
                </li>
                <li className="journey-step">
                  <span className="step-number">02</span>
                  <span>
                    <strong>Review your skills</strong>
                    <small>See what you already know</small>
                  </span>
                </li>
                <li className="journey-step">
                  <span className="step-number">03</span>
                  <span>
                    <strong>Build your roadmap</strong>
                    <small>Plan what to learn next</small>
                  </span>
                </li>
              </ol>
              <div className="journey-footer">
                <span className="footer-check" aria-hidden="true">✓</span>
                <span>A simple plan, made for your goals</span>
              </div>
            </aside>
          </section>

          <footer className="dashboard-footer">
            <span>Small steps. Meaningful progress.</span>
            <span className="footer-accent" aria-hidden="true"></span>
          </footer>
        </>
      )}

      {currentScreen === 'roleSelection' && (
        <RoleSelection
          selectedRole={selectedRole}
          onSelectRole={handleSelectRole}
          onContinue={() => setCurrentScreen('skillsChecklist')}
          onBack={() => setCurrentScreen('dashboard')}
        />
      )}

      {currentScreen === 'skillsChecklist' && (
        <SkillsChecklist
          selectedRole={selectedRole}
          selectedSkillIds={selectedSkillIds}
          onToggleSkill={handleToggleSkill}
          onClearSkills={() => setSelectedSkillIds([])}
          onBack={() => setCurrentScreen('roleSelection')}
          onContinue={() => setCurrentScreen('skillGapAnalysis')}
        />
      )}

      {currentScreen === 'skillGapAnalysis' && (
        <SkillGapAnalysis
          selectedRole={selectedRole}
          selectedSkillIds={selectedSkillIds}
          onBack={() => setCurrentScreen('skillsChecklist')}
          onContinue={() => setCurrentScreen('learningRoadmap')}
        />
      )}

      {currentScreen === 'learningRoadmap' && (
        <LearningRoadmap
          selectedRole={selectedRole}
          selectedSkillIds={selectedSkillIds}
          completedRoadmapSkillIds={completedRoadmapSkillIds}
          onToggleCompletedSkill={handleToggleCompletedSkill}
          onBack={() => setCurrentScreen('skillGapAnalysis')}
        />
      )}
    </main>
  )
}

export default App
