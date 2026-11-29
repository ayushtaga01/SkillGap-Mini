import { careerRoles } from '../data/careerData.js'

function RoleSelection({ selectedRole, onSelectRole, onContinue, onBack }) {
  return (
    <section className="role-selection" aria-labelledby="role-selection-title">
      <button
        className="button button-secondary back-button"
        type="button"
        onClick={onBack}
      >
        <span aria-hidden="true">&larr;</span>
        Back to dashboard
      </button>

      <div className="screen-heading">
        <span className="eyebrow">STEP 1 OF 4</span>
        <h1 id="role-selection-title">Choose your Career Role</h1>
        <p>Select the role you want to work toward. You can change it later.</p>
      </div>

      <div className="role-grid">
        {careerRoles.map((role, index) => {
          const isSelected = selectedRole?.id === role.id

          return (
            <article
              className={`role-card${isSelected ? ' is-selected' : ''}`}
              key={role.id}
            >
              <div className="role-card-top">
                <span className="role-icon" aria-hidden="true">
                  {index === 0 ? 'FE' : 'PY'}
                </span>
                {isSelected && (
                  <span className="selected-badge">
                    <span aria-hidden="true">✓</span> Selected
                  </span>
                )}
              </div>
              <h2>{role.title}</h2>
              <p className="role-description">{role.description}</p>
              <p className="skill-count">
                <strong>{role.skills.length}</strong>
                {role.skills.length === 1 ? ' skill included' : ' skills included'}
              </p>
              <button
                className={`button role-select-button${isSelected ? ' is-selected' : ''}`}
                type="button"
                aria-label={`Select ${role.title} role`}
                aria-pressed={isSelected}
                onClick={() => onSelectRole(role)}
              >
                Select Role
              </button>
            </article>
          )
        })}
      </div>

      <div className="role-selection-footer">
        <p>
          {selectedRole
            ? `${selectedRole.title} selected`
            : 'Choose one role to continue'}
        </p>
        <button
          className="button button-primary continue-button"
          type="button"
          disabled={!selectedRole}
          onClick={onContinue}
        >
          Continue
          <span aria-hidden="true">-&gt;</span>
        </button>
      </div>
    </section>
  )
}

export default RoleSelection
