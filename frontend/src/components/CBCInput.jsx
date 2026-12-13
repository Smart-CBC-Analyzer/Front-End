import { useId } from "react";

// Reusable input for CBC parameters
function CBCInput({
  label,
  name,
  value,
  onChange,
  unit,
  hint,
  error,
  referenceRange,
  disabled = false
}) {
  const inputId = useId();

  return (
    <div className={`field ${error ? "field-invalid" : ""}`}>
      <label htmlFor={inputId} className="field-label">
        {label}
        {unit && <small> ({unit})</small>}
      </label>

      {referenceRange && (
        <small
          id={`${inputId}-range`}
          className="reference-range"
        >
          Normal range: {referenceRange}
        </small>
      )}

      <input
        id={inputId}
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        step="any"
        min="0"
        placeholder="Enter value"
        required
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={
          [
            referenceRange ? `${inputId}-range` : null,
            hint ? `${inputId}-hint` : null,
            error ? `${inputId}-error` : null
          ]
            .filter(Boolean)
            .join(" ") || undefined
        }
      />

      {hint && (
        <small id={`${inputId}-hint`} className="field-hint">
          {hint}
        </small>
      )}

      {error && (
        <small id={`${inputId}-error`} className="field-error">
          {error}
        </small>
      )}
    </div>
  );
}

export default CBCInput;
