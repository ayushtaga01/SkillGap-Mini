const learningRecommendations = {
  html: {
    priority: 'High',
    objective: 'Build clear, semantic page structures with HTML.',
    activity: 'Follow a beginner lesson on headings, links, lists, and forms.',
    task: 'Create a profile page using semantic sections, a list, and a contact link.',
  },
  css: {
    priority: 'High',
    objective: 'Style pages with readable layouts, spacing, and colors.',
    activity: 'Practice selectors, the box model, Flexbox, and CSS Grid.',
    task: 'Style your profile page and arrange its sections into a clean layout.',
  },
  javascript: {
    priority: 'High',
    objective: 'Use JavaScript variables, functions, arrays, and events.',
    activity: 'Work through a beginner JavaScript lesson and run each example.',
    task: 'Add a button to a page that updates a message or counter when clicked.',
  },
  react: {
    priority: 'High',
    objective: 'Build interfaces from components and manage simple state.',
    activity: 'Practice JSX, props, and the useState hook in a small React app.',
    task: 'Build a checklist where users can add or mark items as complete.',
  },
  'responsive design': {
    priority: 'Medium',
    objective: 'Make a page comfortable to use on mobile and desktop screens.',
    activity: 'Learn the mobile-first approach and practice CSS media queries.',
    task: 'Adjust your profile page for a narrow phone screen and a wide desktop.',
  },
  'web accessibility': {
    priority: 'Medium',
    objective: 'Make web content usable with keyboards and assistive technology.',
    activity: 'Review semantic HTML, form labels, keyboard focus, and color contrast.',
    task: 'Test your page without a mouse and add labels to any form controls.',
  },
  'git and version control': {
    priority: 'Medium',
    objective: 'Track code changes and save work in useful steps.',
    activity: 'Practice Git status, add, commit, log, and creating a branch.',
    task: 'Make two small changes to a practice project and commit each separately.',
  },
  'python programming': {
    priority: 'High',
    objective: 'Write Python code using variables, conditions, loops, and functions.',
    activity: 'Complete a beginner Python lesson and run the code examples.',
    task: 'Create a command-line unit converter that validates user input.',
  },
  fastapi: {
    priority: 'High',
    objective: 'Create simple web API endpoints with FastAPI.',
    activity: 'Follow a FastAPI introduction covering routes and request data.',
    task: 'Build a small endpoint that accepts an item and returns it as JSON.',
  },
  'rest apis': {
    priority: 'High',
    objective: 'Understand how HTTP methods and status codes shape an API.',
    activity: 'Review GET, POST, PUT, and DELETE requests with JSON examples.',
    task: 'Write down the endpoints and HTTP methods for a simple task list API.',
  },
  'sql basics': {
    priority: 'High',
    objective: 'Read and change data with basic SQL queries.',
    activity: 'Practice SELECT, INSERT, UPDATE, DELETE, and simple filtering.',
    task: 'Create a skills table and write queries to add and list skills.',
  },
  sqlite: {
    priority: 'Medium',
    objective: 'Store and retrieve application data in a SQLite database.',
    activity: 'Follow a beginner SQLite guide on tables and running queries.',
    task: 'Create a small local database for career roles and their skills.',
  },
  'testing and debugging': {
    priority: 'Medium',
    objective: 'Find mistakes and check that code works as expected.',
    activity: 'Practice reading error messages and writing a few simple tests.',
    task: 'Test a function with normal, empty, and unexpected input values.',
  },
}

function getRecommendation(skillName) {
  const recommendation = learningRecommendations[skillName.toLowerCase()]

  if (recommendation) {
    return recommendation
  }

  return {
    priority: 'Medium',
    objective: `Build a beginner foundation in ${skillName}.`,
    activity: `Follow an introductory lesson about ${skillName} and practice each example.`,
    task: `Create a small practice example that uses ${skillName}.`,
  }
}

function LearningRoadmap({
  selectedRole,
  selectedSkillIds,
  completedRoadmapSkillIds,
  onToggleCompletedSkill,
  onBack,
}) {
  const selectedSkillIdSet = new Set(selectedSkillIds)
  const completedSkillIdSet = new Set(completedRoadmapSkillIds)
  const missingSkills = selectedRole.skills.filter(
    (skill) => !selectedSkillIdSet.has(skill.id),
  )
  const completedCount = missingSkills.filter((skill) =>
    completedSkillIdSet.has(skill.id),
  ).length
  const progressPercent =
    missingSkills.length === 0
      ? 0
      : Math.round((completedCount / missingSkills.length) * 100)

  return (
    <section className="roadmap-page" aria-labelledby="roadmap-title">
      <button
        className="button button-secondary back-button"
        type="button"
        onClick={onBack}
      >
        <span aria-hidden="true">&larr;</span>
        Back to skill gap analysis
      </button>

      <div className="screen-heading roadmap-heading">
        <span className="eyebrow">STEP 4 OF 4</span>
        <h1 id="roadmap-title">Your Learning Roadmap</h1>
        <p>
          Build your {selectedRole.title} skills one practical step at a time.
        </p>
      </div>

      {missingSkills.length === 0 ? (
        <section className="roadmap-empty" aria-live="polite">
          <span className="roadmap-empty-icon" aria-hidden="true">
            ✓
          </span>
          <h2>Excellent work!</h2>
          <p>
            You selected all the required skills for {selectedRole.title}, so
            there are no missing skills to add to your roadmap.
          </p>
        </section>
      ) : (
        <>
          <section className="roadmap-progress" aria-label="Roadmap progress">
            <div className="roadmap-progress-heading">
              <div>
                <h2>Your progress</h2>
                <p aria-live="polite">
                  {completedCount} of {missingSkills.length} skills completed
                </p>
              </div>
              <span className="roadmap-progress-percent">{progressPercent}%</span>
            </div>
            <div
              className="roadmap-progress-track"
              role="progressbar"
              aria-label="Roadmap skills completed"
              aria-valuemin="0"
              aria-valuemax={missingSkills.length}
              aria-valuenow={completedCount}
              aria-valuetext={`${completedCount} of ${missingSkills.length} skills completed`}
            >
              <span
                className="roadmap-progress-fill"
                style={{ width: `${progressPercent}%` }}
              ></span>
            </div>
          </section>

          <ol className="roadmap-list">
            {missingSkills.map((skill, index) => {
              const isCompleted = completedSkillIdSet.has(skill.id)
              const recommendation = getRecommendation(skill.name)
              const checkboxId = `roadmap-complete-${skill.id}`

              return (
                <li className="roadmap-list-item" key={skill.id}>
                  <article
                    className={`roadmap-card${isCompleted ? ' is-completed' : ''}`}
                  >
                    <div className="roadmap-card-header">
                      <span className="roadmap-step-number">
                        STEP {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`priority-badge priority-${recommendation.priority.toLowerCase()}`}
                      >
                        {recommendation.priority} priority
                      </span>
                    </div>

                    <h2>{skill.name}</h2>

                    <div className="roadmap-detail">
                      <h3>Learning objective</h3>
                      <p>{recommendation.objective}</p>
                    </div>
                    <div className="roadmap-detail">
                      <h3>Recommended learning activity</h3>
                      <p>{recommendation.activity}</p>
                    </div>
                    <div className="roadmap-detail roadmap-task">
                      <h3>Practical mini-task</h3>
                      <p>{recommendation.task}</p>
                    </div>

                    <div className="roadmap-card-footer">
                      <input
                        id={checkboxId}
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => onToggleCompletedSkill(skill.id)}
                      />
                      <label htmlFor={checkboxId}>
                        {isCompleted
                          ? `${skill.name} completed`
                          : `Mark ${skill.name} as completed`}
                      </label>
                    </div>
                  </article>
                </li>
              )
            })}
          </ol>
        </>
      )}
    </section>
  )
}

export default LearningRoadmap
