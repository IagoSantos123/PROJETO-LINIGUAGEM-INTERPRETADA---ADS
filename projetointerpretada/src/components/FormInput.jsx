export default function FormInput({ label, type, value, onChange }) {
    return (
      <div className="form-group">
        <label>{label}</label>
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
    );
  }
  