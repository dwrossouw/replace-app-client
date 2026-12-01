
import { CheckCircle2, Circle } from "lucide-react";

function PasswordRequirements(props) {
  const { password } = props;

  const requirements = [
    {
      label: "Between 6 and 20 characters",
      isValid: password.length >= 6 && password.length <= 20,
    },
    {
      label: "At least one uppercase letter",
      isValid: /[A-Z]/.test(password),
    },
    {
      label: "At least one lowercase letter",
      isValid: /[a-z]/.test(password),
    },
    {
      label: "At least one number",
      isValid: /[0-9]/.test(password),
    },
    {
      label: "Only permitted characters, no spaces",
      isValid:
        password.length > 0 &&
        /^[A-Za-z0-9!@#$%^&*(),.?":{}|<>_-]+$/.test(password),
    },
  ];

  const allRequirementsMet = requirements.every(
    (requirement) => requirement.isValid,
  );

  return (
    <div
      id="passwordRequirements"
      className="mt-3 rounded-xl bg-sage/10 p-4"
    >
      <p className="mb-3 text-xs font-bold text-forest">
        Your password must contain:
      </p>

      <ul className="flex flex-col gap-2">
        {requirements.map((requirement) => {
          const Icon = requirement.isValid
            ? CheckCircle2
            : Circle;

          return (
            <li
              key={requirement.label}
              className={`flex items-center gap-2 text-xs transition-colors duration-200 ${
                requirement.isValid
                  ? "text-forest"
                  : "text-charcoal/60"
              }`}
            >
              <Icon
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              />

              <span className="sr-only">
                {requirement.isValid ? "Met: " : "Not met: "}
              </span>

              <span>{requirement.label}</span>
            </li>
          );
        })}
      </ul>

      <div role="status">
        {allRequirementsMet && (
          <p className="mt-3 border-t border-sage/30 pt-3 text-xs font-bold text-forest">
            All password requirements met!
          </p>
        )}
      </div>
    </div>
  );
}

export default PasswordRequirements;
