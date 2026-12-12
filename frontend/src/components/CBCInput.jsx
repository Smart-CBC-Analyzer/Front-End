// Reusable input for CBC parameters
function CBCInput({ label, name, value, onChange, unit, hint }) {
  return (
    <label className="field">
      <span>
        {label} <small>({unit})</small>
      </span>

      <input
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        step="any"
        min="0"
        placeholder="Enter value"
        required
      />

      {hint && <small className="field-hint">{hint}</small>}
    </label>
  );
}

export default CBCInput;
