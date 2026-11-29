function SkillGapAnalysis({
  selectedRole,
  selectedSkillIds,
  onBack,
  onContinue,
}) {
  const requiredSkills = selectedRole?.skills ?? []
  const selectedSkillIdSet = new Set(selectedSkillIds)
  const skillsYouKnow = requiredSkills.filter((skill) =>
    selectedSkillIdSet.has(skill.id),
  )
  const skillsToImprove = requiredSkills.filter(
    (skill) => !selectedSkillIdSet.has(skill.id),
  )
  const totalRequiredSkills = requiredSkills.length
  const knownSkillsCount = skillsYouKnow.length
  const missingSkillsCount = skillsToImprove.length
  const skillCoverage =
    totalRequiredSkills === 0
      ? 0
      : Math.round((knownSkillsCount / totalRequiredSkills) * 100)

  return (
    <section className="analysis-page" aria-labelledby="analysis-title">
      <button
        className="button button-secondary back-button"
        type="button"
        onClick={onBack}
      >
        <span aria-hidden="true">&larr;</span>
        Back to skills checklist
      </button>

      <div className="screen-heading analysis-heading">
        <span className="eyebrow">STEP 3 OF 4</span>
        <h1 id="analysis-title">Your Skill Gap Analysis</h1>
        <p>Here is how your current skills compare with this role.</p>
      </div>

      <section className="analysis-summary" aria-label="Skill coverage summary">
        <div className="analysis-summary-heading">
          <div>
            <span className="eyebrow">CAREER ROLE</span>
            <h2>{selectedRole.title}</h2>
          </div>
          <div className="coverage-value">
            <strong>{skillCoverage}%</strong>
            <span>skill coverage</span>
          </div>
        </div>

        <div
          className="coverage-track"
          role="progressbar"
          aria-label="Skill coverage"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={skillCoverage}
        >
          <span
            className="coverage-fill"
            style={{ width: `${skillCoverage}%` }}
          ></span>
        </div>

        <dl className="analysis-metrics">
          <div className="analysis-metric">
            <dt>Total required skills</dt>
            <dd>{totalRequiredSkills}</dd>
          </div>
          <div className="analysis-metric known-metric">
            <dt>Known skills</dt>
            <dd>{knownSkillsCount}</dd>
          </div>
          <div className="analysis-metric missing-metric">
            <dt>Missing skills</dt>
            <dd>{missingSkillsCount}</dd>
          </div>
        </dl>
      </section>

      <div className="skill-breakdown">
        <section
          className="breakdown-section known-skills-section"
          aria-labelledby="known-skills-title"
        >
          <div className="breakdown-heading">
            <span className="breakdown-icon known-icon" aria-hidden="true">
              ✓
            </span>
            <div>
              <h2 id="known-skills-title">Skills You Know</h2>
              <p>{knownSkillsCount} skills selected</p>
            </div>
          </div>
          {skillsYouKnow.length > 0 ? (
            <ul className="breakdown-list">
              {skillsYouKnow.map((skill) => (
                <li key={skill.id}>
                  <span className="skill-status known-status" aria-hidden="true">
                    ✓
                  </span>
                  {skill.name}
                </li>
              ))}
            </ul>
          ) : (
            <p className="breakdown-empty">
              No skills selected yet. Go back to the checklist to mark your
              current skills.
            </p>
          )}
        </section>

        <section
          className="breakdown-section improve-skills-section"
          aria-labelledby="improve-skills-title"
        >
          <div className="breakdown-heading">
            <span className="breakdown-icon improve-icon" aria-hidden="true">
              +
            </span>
            <div>
              <h2 id="improve-skills-title">Skills to Improve</h2>
              <p>{missingSkillsCount} skills to learn</p>
            </div>
          </div>
          {skillsToImprove.length > 0 ? (
            <ul className="breakdown-list">
              {skillsToImprove.map((skill) => (
                <li key={skill.id}>
                  <span className="skill-status improve-status" aria-hidden="true">
                    +
                  </span>
                  {skill.name}
                </li>
              ))}
            </ul>
          ) : (
            <p className="breakdown-empty">
              You selected all the required skills for this role.
            </p>
          )}
        </section>
      </div>

      <div className="analysis-footer">
        <p>Your roadmap will focus on the skills you are still developing.</p>
        <button
          className="button button-primary continue-button"
          type="button"
          onClick={onContinue}
        >
          Continue
          <span aria-hidden="true">-&gt;</span>
        </button>
      </div>
    </section>
  )
}

export default SkillGapAnalysis
