import { getPasswordRequirements } from '../authValidation';

function PasswordRequirements({ password }) {
  const requirements = getPasswordRequirements(password);

  return (
    <ul className="password-requirements" aria-label="Password requirements">
      {requirements.map(({ label, met }) => (
        <li className={met ? 'is-met' : ''} key={label}>
          <span aria-hidden="true">{met ? '✓' : '○'}</span>
          {label}
        </li>
      ))}
    </ul>
  );
}

export default PasswordRequirements;
