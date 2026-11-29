function SkillsChecklist({
  selectedRole,
  selectedSkillIds,
  onToggleSkill,
  onClearSkills,
  onBack,
  onContinue,
}) {
  const selectedCount = selectedSkillIds.length

  return (
    <section className="skills-checklist" aria-labelledby="skills-title">
      <button
        className="button button-secondary back-button"
        type="button"
        onClick={onBack}
      >
        <span aria-hidden="true">&larr;</span>
        Back to career roles
      </button>

      <div className="screen-heading skills-heading">
        <span className="eyebrow">STEP 2 OF 4</span>
        <h1 id="skills-title">Select Your Skills</h1>
        <p>Choose the skills you already have. You can update these later.</p>
      </div>

      <section className="selected-role-summary" aria-label="Selected career role">
        <span className="role-icon" aria-hidden="true">✓</span>
        <div>
          <span className="eyebrow">YOUR SELECTED ROLE</span>
          <h2>{selectedRole.title}</h2>
          <p>{selectedRole.description}</p>
        </div>
      </section>

      <div className="skills-toolbar">
        <p className="skills-count" aria-live="polite">
          <strong>
            {selectedCount} of {selectedRole.skills.length}
          </strong>{' '}
          skills selected
        </p>
        <button
          className="text-button"
          type="button"
          onClick={onClearSkills}
          disabled={selectedCount === 0}
          aria-label="Clear all selected skills"
        >
          Clear selections
        </button>
      </div>

      <div className="skill-options">
        {selectedRole.skills.map((skill) => {
          const isSelected = selectedSkillIds.includes(skill.id)

          return (
            <label
              className={`skill-option${isSelected ? ' is-selected' : ''}`}
              htmlFor={skill.id}
              key={skill.id}
            >
              <input
                id={skill.id}
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggleSkill(skill.id)}
              />
              <span className="skill-option-name">{skill.name}</span>
              <span className="skill-option-indicator" aria-hidden="true">
                {isSelected ? 'Selected' : 'Add skill'}
              </span>
            </label>
          )
        })}
      </div>

      <div className="skills-footer">
        <p>Your selected skills will be used to find your skill gaps.</p>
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

export default SkillsChecklist
